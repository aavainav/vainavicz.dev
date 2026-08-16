import { createService, Singleton } from "@shrub/core";

import { ICreateModelResult, ITabService } from "./tab";
import { IllinoisTabModel } from "../../models";

import { Mutable } from "../../utils/mutable";

export const IIllinoisTabService = createService<IIllinoisTabService>("area-report-illinois-tab-service");

export interface IIllinoisTabService extends ITabService<IllinoisTabModel> {
}

@Singleton
export class IllinoisTabService implements IIllinoisTabService {
    private readonly _model: IllinoisTabModel;
    
    get model(): IllinoisTabModel {
        return this._model;
    }

    async createModel(): Promise<ICreateModelResult> {
        // Empty model for now so the component will render.
        return { success: true };
    }

    setModel(model: IllinoisTabModel) {
        (<Mutable<IllinoisTabModel>>this._model) = model;
    }
}