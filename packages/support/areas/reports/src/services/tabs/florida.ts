import { createService, Singleton } from "@shrub/core";

import { ICreateModelResult, ITabService } from "./tab";
import { FloridaTabModel } from "../../models";

export const IFloridaTabService = createService<IFloridaTabService>("area-report-florida-tab-service");

export interface IFloridaTabService extends ITabService<FloridaTabModel> {
}

@Singleton
export class FloridaTabService implements IFloridaTabService {
    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<FloridaTabModel>> {
        // Empty model for now so the component will render.
        return { success: true, model: FloridaTabModel.create() };
    }
}