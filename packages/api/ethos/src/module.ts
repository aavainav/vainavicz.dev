import { createRequestClient, ICoreConfiguration, CoreModule } from "@api/core";
import { IModule, IModuleConfigurator, IModuleInitializer } from "@shrub/core";

import { remoteEthosClientFactory, IEthosRemoteGatewayClient } from "./gateway/remote";
import { IEthosClientOptions } from "./options";

export class EthosModule implements IModule {
    readonly name = "api-ethos";
    readonly dependencies = [CoreModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IEthosClientOptions>(IEthosClientOptions);
    }

    configure({ config, options } : IModuleConfigurator): void | Promise<void> {
        const url = options.get<IEthosClientOptions>(IEthosClientOptions).apiUrl;
        config.get<ICoreConfiguration>(ICoreConfiguration).useClient(IEthosRemoteGatewayClient, remoteEthosClientFactory({
            url: url,
            client: createRequestClient()
        }));
    }
}