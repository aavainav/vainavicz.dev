import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import {
    s438CitationSchema,
    IEthosClientService, 
    IScionClientService, 
    S438CitationForm
} from "@support/workbench";

import { ScionTabModel } from "../../models";
import { INavTabService } from "../nav-tab";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";

export const IScionTabService = createService<IScionTabService>("area-report-scion-tab-service");

export interface IScionTabService extends ITabService<ScionTabModel> {
}

@Singleton
export class ScionTabService implements IScionTabService {
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService,
        @INavTabService private readonly navTabService: INavTabService,
        @IScionClientService private readonly scionClientService: IScionClientService) {

    }

    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<ScionTabModel>> {
        const emptyModel = ScionTabModel.create();
        
        const response = await this.ethosClientService.getReportByIdentifier({ uniqueIdentifier });
        if (!response.success || !response.result) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: [
                    {
                        title: "Error",
                        message: response.error ?? "There was an issue fetching the report data from ethos. Please try again later.",
                        errorLevel: ErrorLevel.error
                    }
                ]
            };
        }

        const serializedData = response.result.serializedData;
        if (!serializedData) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: [
                    {
                        title: "Error",
                        message: `No serialized data could be found for report: ${response.result.uniqueIdentifier}`,
                        errorLevel: ErrorLevel.error
                    }
                ]
            };
        }

        const parser = createParser<S438CitationForm>(s438CitationSchema);
        const parseResult = parser.parse(serializedData);

        if (!parseResult.success) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: parseResult.error.issues.map((issue) => {
                    return {
                        title: issue.path.toString(),
                        message: issue.message,
                        errorLevel: ErrorLevel.error
                    }
                }) 
            };
        }

        const extractResponse = await this.scionClientService.extract(parseResult.data.data.masterRecordNumber);

        if (!extractResponse.success && extractResponse.error) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: [
                    {
                        title: "Error",
                        message: extractResponse.error,
                        errorLevel: ErrorLevel.error
                    }
                ] 
            };
        }

        return { success: true, model: ScionTabModel.create({ data: extractResponse.result }) };
    }
}