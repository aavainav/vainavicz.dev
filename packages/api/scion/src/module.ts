import { CoreModule, } from "@api/core";
import { IModule, IModuleInitializer } from "@shrub/core";

import { IScionClientOptions } from "./options";

export class ScionModule implements IModule {
    readonly name = "api-scion";
    readonly dependencies = [CoreModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IScionClientOptions>(IScionClientOptions);
    }
}