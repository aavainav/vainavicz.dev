import { CoreModule, } from "@api/core";
import { IModule, IModuleInitializer } from "@shrub/core";

import { IScuttiesClientOptions } from "./options";

export class ScuttiesModule implements IModule {
    readonly name = "api-scutties";
    readonly dependencies = [CoreModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IScuttiesClientOptions>(IScuttiesClientOptions);
    }
}