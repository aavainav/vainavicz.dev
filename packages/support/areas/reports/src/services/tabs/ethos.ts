import { createService, Singleton } from "@shrub/core";

import { EthosTabModel } from "../../models";
import { ICreateModelResult, ITabService } from "./tab";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService extends ITabService<EthosTabModel> {
}

@Singleton
export class EthosTabService implements IEthosTabService {
    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<EthosTabModel>> {
        return { success: true, model: EthosTabModel.create() };
    }
}