import { createService, Singleton } from "@shrub/core";

import { ITabService } from "./tab";
import { EthosTabModel } from "../../models";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService extends ITabService<EthosTabModel> {
}

@Singleton
export class EthosTabService implements IEthosTabService {
    async createModel(uniqueIdentifier: string): Promise<any> {
        throw new Error("Not implemented yet.")
    }
}