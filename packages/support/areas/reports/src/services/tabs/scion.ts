import { createService, Singleton } from "@shrub/core";

import { ScionTabModel } from "../../models";
import { ICreateModelResult, ITabService } from "./tab";

export const IScionTabService = createService<IScionTabService>("area-report-scion-tab-service");

export interface IScionTabService extends ITabService<ScionTabModel> {
}

@Singleton
export class ScionTabService implements IScionTabService {
    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<ScionTabModel>> {
        return { success: true, model: ScionTabModel.create() };
    }
}