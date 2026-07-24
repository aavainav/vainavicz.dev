import { createRequestClient, ICoreConfiguration, CoreModule, } from "@api/core";
import { IModule, IModuleConfigurator, IModuleInitializer } from "@shrub/core";

import { remoteScionClientFactory, IScionRemoteGatewayClient } from "./gateway/remote";
import { IScionClientOptions } from "./options";

export class ScionModule implements IModule {
    readonly name = "api-scion";
    readonly dependencies = [CoreModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IScionClientOptions>(IScionClientOptions);
    }

    configure({ config, options } : IModuleConfigurator): void | Promise<void> {
        const url = options.get<IScionClientOptions>(IScionClientOptions).apiUrl;
        config.get<ICoreConfiguration>(ICoreConfiguration).useClient(IScionRemoteGatewayClient, remoteScionClientFactory({
            url: url,
            client: createRequestClient()
        }));
    }
}