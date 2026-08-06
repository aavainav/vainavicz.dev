import { createParser, s438Schema, S438CitationForm } from "@common/schemas";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, IScionClientService } from "@support/workbench";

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
        const getFormInstanceResponse = await this.ethosClientService.getReportByIdentifier({ uniqueIdentifier: uniqueIdentifier });

        if (!getFormInstanceResponse.success || !getFormInstanceResponse.result) {
            return { success: false, model: emptyModel, error: getFormInstanceResponse.error ?? "There was an issue fetching the report status from ethos. Please try again later." };
        }

        let formData: S438CitationForm; 
        const serializedData = getFormInstanceResponse.result.serializedData;
        if (serializedData) {
            const parser = createParser<S438CitationForm>(s438Schema.schema);
            const result = parser.parse(serializedData);

            if (!result.success) {
                return { success: result.success, model: emptyModel, error: result.error.issues.join() };
            }

            formData = result.data;
        } else {
            return { success: false, model: emptyModel, error: "No serialized data found." };
        }

        const extractResponse = await this.scionClientService.extract(formData.masterRecordNumber);

        if (!extractResponse.success || !extractResponse.error) {
            return { success: false, model: emptyModel, error: extractResponse.error };
        }

        return { success: true, model: ScionTabModel.create({ data: extractResponse.result }) };
    }
}