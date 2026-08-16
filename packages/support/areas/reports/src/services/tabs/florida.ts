import { createService, Singleton } from "@shrub/core";

import { ICreateModelResult, ITabService } from "./tab";
import { FloridaTabModel } from "../../models";

import { Mutable } from "../../utils/mutable";

export const IFloridaTabService = createService<IFloridaTabService>("area-report-florida-tab-service");

export interface IFloridaTabService extends ITabService<FloridaTabModel> {
}

@Singleton
export class FloridaTabService implements IFloridaTabService {
    private readonly _model: FloridaTabModel;

    get model(): FloridaTabModel {
        return this._model;
    }

    async createModel(): Promise<ICreateModelResult> {
        // Empty model for now so the component will render.
        return { success: true };
    }

    setModel(model: FloridaTabModel) {
        (<Mutable<FloridaTabModel>>this._model) = model;
    }
}