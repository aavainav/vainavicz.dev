import { CoreModule } from "@api/core";
import { IModule, IModuleInitializer } from "@shrub/core";

import { IEthosClientOptions } from "./options";

export class EthosModule implements IModule {
    readonly name = "api-ethos";
    readonly dependencies = [CoreModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IEthosClientOptions>(IEthosClientOptions);
    }
}