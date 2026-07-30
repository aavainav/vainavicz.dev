import { IServiceCollection } from "@shrub/core";
import client, { IRequestClient, RequestError, RequestErrorCode } from "@api/core";
import { remoteEthosClientFactory, IEthosRemoteGatewayClient } from "@api/ethos";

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
            .use((context) => {
                if (!context.request.options.requireAuthentication) {
                    context.next();
                    return;
                }

                const currentSession = sessionService.currentSession;
                if (!currentSession) {
                    context.reject(new RequestError({ 
                        code: RequestErrorCode.clientError, 
                        message: "A current session is required in order to send an authorized api request.",
                        request: context.request 
                    }));
                    
                    return;
                }

                context.next({
                    ...context,
                    request: context.request.withHeader("Authorization", `Bearer ${currentSession.accessToken}`)
                });
            })
    };
}