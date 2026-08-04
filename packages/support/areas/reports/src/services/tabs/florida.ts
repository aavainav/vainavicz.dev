import { createService, Singleton } from "@shrub/core";

import { ITabService } from "./tab";
import { FloridaTabModel } from "../../models";

export const IFloridaTabService = createService<IFloridaTabService>("area-report-florida-tab-service");

export interface IFloridaTabService extends ITabService<FloridaTabModel> {
}

@Singleton
export class FloridaTabService implements IFloridaTabService {
    async createModel(uniqueIdentifier: string): Promise<any> {
        throw new Error("Not implemented yet.")
    }
}