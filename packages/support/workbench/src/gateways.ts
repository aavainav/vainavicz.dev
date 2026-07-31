import { IServiceCollection } from "@shrub/core";
import client, { IRequestClient } from "@api/core";
import { remoteEthosClientFactory, IEthosRemoteGatewayClient } from "@api/ethos";

import { useAuthentication } from "./interceptors/authentication";
import { IWorkbenchConfiguration } from "./module";
import { IWorkbenchOptions } from "./options";
import { ISessionService } from "./services";

export function configureGateways(config: IWorkbenchConfiguration, services: IServiceCollection, options: IWorkbenchOptions): void {
    config.useClient(IEthosRemoteGatewayClient, remoteEthosClientFactory({ url: options.ethosUrl, client: createRequestClient(services) }));
}

function createRequestClient(services: IServiceCollection): IRequestClient {
    const sessionService = services.get<ISessionService>(ISessionService);

    return {
        ...client,
        request: options => client.request(options)
            .use((context) => useAuthentication(context, sessionService))
    };
}