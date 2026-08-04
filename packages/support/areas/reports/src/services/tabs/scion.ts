import { createService, Singleton } from "@shrub/core";

import { ITabService } from "./tab";
import { ScionTabModel } from "../../models";

export const IScionTabService = createService<IScionTabService>("area-report-scion-tab-service");

export interface IScionTabService extends ITabService<ScionTabModel> {
}

@Singleton
export class ScionTabService implements IScionTabService {
    async createModel(uniqueIdentifier: string): Promise<any> {
        throw new Error("Not implemented yet.")
    }
}