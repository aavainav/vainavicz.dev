import { createConfig, IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IClientType, ClientFactory } from "./client";
import { IAuthenticationService, AuthenticationService } from "./authentication";

export const ICoreConfiguration = createConfig<ICoreConfiguration>();
export interface ICoreConfiguration {
    /** Registers a client type and factory. */
    useClient<TClient>(clientType: IClientType<TClient>, factory: ClientFactory<TClient>): void;
}

/** Core module that provides support for configuring Api clients. */
export class CoreModule implements IModule {
    readonly name = "api-core";
    readonly dependencies = [];

    initialize(init: IModuleInitializer): void {
        init.config(ICoreConfiguration).register(() => ({
            useClient: (clientType, factory) => clientType.configure({ factory })
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAuthenticationService, AuthenticationService>(IAuthenticationService, AuthenticationService);
    }
}