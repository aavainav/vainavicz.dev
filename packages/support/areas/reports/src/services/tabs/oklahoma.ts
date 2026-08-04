import { createService, Singleton } from "@shrub/core";

import { ITabService } from "./tab";
import { OklahomaTabModel } from "../../models";

export const IOklahomaTabService = createService<IOklahomaTabService>("area-report-oklahoma-tab-service");

export interface IOklahomaTabService extends ITabService<OklahomaTabModel> {
}

@Singleton
export class OklahomaTabService implements IOklahomaTabService {
    async createModel(uniqueIdentifier: string): Promise<any> {
        throw new Error("Not implemented yet.")
    }
}