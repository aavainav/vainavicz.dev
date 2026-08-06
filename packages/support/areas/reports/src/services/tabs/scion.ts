import { IExtractResponse } from "@api/scion";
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

        let extractObject: IExtractResponse;
        const serializedData = getFormInstanceResponse.result.serializedData;
        if (serializedData) {
            extractObject = <IExtractResponse>JSON.parse(serializedData);
        }

        const extractResponse = await this.scionClientService.extract(extractObject.masterRecordNumber);

        if (!extractResponse.success || !extractResponse.error) {
            return { success: false, model: emptyModel, error: extractResponse.error };
        }

        return { success: true, model: ScionTabModel.create() };
    }
}