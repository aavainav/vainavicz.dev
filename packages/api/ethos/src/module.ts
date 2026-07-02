import { IModule, IServiceRegistration } from "@shrub/core";
import { IEthosRemoteGatewayClient, EthosRequestClient } from "./gateway/remote";
import { ISearchService, SearchService } from "./services/search";

export class EthosModule implements IModule {
    readonly name = "api-ethos";
    readonly dependencies = [];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IEthosRemoteGatewayClient, EthosRequestClient>(IEthosRemoteGatewayClient, EthosRequestClient);
        registration.register<ISearchService, SearchService>(ISearchService, SearchService);
    }
}