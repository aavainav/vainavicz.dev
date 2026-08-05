import client, { IRequestClient } from "@api/core";
import { remoteEthosClientFactory, IEthosRemoteGatewayClient } from "@api/ethos";
import { IScionRemoteGatewayClient, remoteScionClientFactory } from "@api/scion";
import { IScuttiesRemoteGatewayClient, remoteScuttiesClientFactory } from "@api/scutties";
import { IServiceCollection } from "@shrub/core";

import { useAuthentication, useAuthorization, useScionAuthentication } from "./interceptors";
import { IWorkbenchConfiguration } from "./module";
import { IWorkbenchOptions } from "./options";
import { INavigationService, ISessionService } from "./services";


export function configureGateways(config: IWorkbenchConfiguration, services: IServiceCollection, options: IWorkbenchOptions): void {
    config.useClient(IEthosRemoteGatewayClient, remoteEthosClientFactory({ url: options.ethosUrl, client: createRequestClient(services) }));
    config.useClient(IScionRemoteGatewayClient, remoteScionClientFactory({ url: options.scionUrl, client: createScionRequestClient(services)}));
    config.useClient(IScuttiesRemoteGatewayClient, remoteScuttiesClientFactory({ url: options.ethosUrl, client: createRequestClient(services) }));
}

function createRequestClient(services: IServiceCollection): IRequestClient {
    const navigationService = services.get<INavigationService>(INavigationService);
    const sessionService = services.get<ISessionService>(ISessionService);

    return {
        ...client,
        request: options => client.request(options)
            .use((context) => useAuthentication(context, sessionService))
            .use((context) => useAuthorization(context, navigationService, sessionService))
    };
}

function createScionRequestClient(services: IServiceCollection): IRequestClient {
    const navigationService = services.get<INavigationService>(INavigationService);
    const sessionService = services.get<ISessionService>(ISessionService);

    return {
        ...client,
        request: options => client.request(options)
            .use((context) => useScionAuthentication(context))
            .use((context) => useAuthorization(context, navigationService, sessionService))
    };
}