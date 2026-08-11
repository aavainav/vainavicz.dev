import { createService, Singleton } from "@shrub/core";

import { ICreateModelResult, ITabService } from "./tab";
import { IllinoisTabModel } from "../../models";

export const IIllinoisTabService = createService<IIllinoisTabService>("area-report-illinois-tab-service");

export interface IIllinoisTabService extends ITabService<IllinoisTabModel> {
}

@Singleton
export class IllinoisTabService implements IIllinoisTabService {
    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<IllinoisTabModel>> {
        // Empty model for now so the component will render.
        return { success: true, model: IllinoisTabModel.create() };
    }
}