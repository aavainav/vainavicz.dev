import { IModule, IServiceRegistration } from "@shrub/core";
import { IScionRemoteGatewayClient, ScionRequestClient } from "./gateway/remote";

export class ScionModule implements IModule {
    readonly name = "api-scion";
    readonly dependencies = [];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IScionRemoteGatewayClient, ScionRequestClient>(IScionRemoteGatewayClient, ScionRequestClient);
    }
}