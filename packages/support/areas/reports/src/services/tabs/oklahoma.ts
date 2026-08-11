import { createService, Singleton } from "@shrub/core";

import { ICreateModelResult, ITabService } from "./tab";
import { OklahomaTabModel } from "../../models";

export const IOklahomaTabService = createService<IOklahomaTabService>("area-report-oklahoma-tab-service");

export interface IOklahomaTabService extends ITabService<OklahomaTabModel> {
}

@Singleton
export class OklahomaTabService implements IOklahomaTabService {
    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<OklahomaTabModel>> {
        // Empty model for now so the component will render.
        return { success: true, model: OklahomaTabModel.create() };
    }
}