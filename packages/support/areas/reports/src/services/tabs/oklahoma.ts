import { createService, Singleton } from "@shrub/core";

import { ICreateModelResult, ITabService } from "./tab";
import { OklahomaTabModel } from "../../models";

export const IOklahomaTabService = createService<IOklahomaTabService>("area-report-oklahoma-tab-service");

export interface IOklahomaTabService extends ITabService<OklahomaTabModel> {
}

@Singleton
export class OklahomaTabService implements IOklahomaTabService {
    private readonly _model: OklahomaTabModel;
    
    get model(): OklahomaTabModel {
        return this._model;
    }

    async createModel(): Promise<ICreateModelResult> {
        // Empty model for now so the component will render.
        return { success: true };
    }
}