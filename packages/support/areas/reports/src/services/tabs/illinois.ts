import { createService, Singleton } from "@shrub/core";

import { ITabService } from "./tab";
import { IllinoisTabModel } from "../../models";

export const IIllinoisTabService = createService<IIllinoisTabService>("area-report-illinois-tab-service");

export interface IIllinoisTabService extends ITabService<IllinoisTabModel> {
}

@Singleton
export class IllinoisTabService implements IIllinoisTabService {
    async createModel(uniqueIdentifier: string): Promise<any> {
        throw new Error("Not implemented yet.")
    }
}