import { IModule, IServiceRegistration } from "@shrub/core";
import { IEthosRemoteGatewayClient, EthosRequestClient } from "./gateway/remote";
import { ISearchService, SearchService } from "./services/search";

export class ScionModule implements IModule {
    readonly name = "api-scion";
    readonly dependencies = [];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IEthosRemoteGatewayClient, EthosRequestClient>(IEthosRemoteGatewayClient, EthosRequestClient);
        registration.register<ISearchService, SearchService>(ISearchService, SearchService);
    }
}