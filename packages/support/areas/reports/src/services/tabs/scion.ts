import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import {
    s438CitationSchema,
    IEthosClientService, 
    IScionClientService, 
    S438CitationForm
} from "@support/workbench";

import { ScionTabModel } from "../../models";
import { ICreateModelResult, ITabService } from "./tab";

export const IScionTabService = createService<IScionTabService>("area-report-scion-tab-service");

export interface IScionTabService extends ITabService<ScionTabModel> {
}

@Singleton
export class ScionTabService implements IScionTabService {
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService,
        @IScionClientService private readonly scionClientService: IScionClientService) {

    }

    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<ScionTabModel>> {
        const emptyModel = ScionTabModel.create();
        
        const response = await this.ethosClientService.getReportByIdentifier({ uniqueIdentifier });
        if (!response.success || !response.result) {
            return { 
                success: false, 
                model: emptyModel, 
                error: response.error ?? "There was an issue fetching the report status from ethos. Please try again later." 
            };
        }

        const serializedData = response.result.serializedData;
        if (!serializedData) {
            return { success: false, model: emptyModel, error: "No serialized data found." };
        }

        const parser = createParser<S438CitationForm>(s438CitationSchema);
        const parseResult = parser.parse(serializedData);

        if (!parseResult.success) {
            const errorMessage = parseResult.error.issues.map(issue => issue.message).join(", ");
            return { success: false, model: emptyModel, error: errorMessage };
        }

        const extractResponse = await this.scionClientService.extract(parseResult.data.data.masterRecordNumber);

        if (!extractResponse.success) {
            return { success: false, model: emptyModel, error: extractResponse.error };
        }

        return { success: true, model: ScionTabModel.create({ data: extractResponse.result }) };
    }
}