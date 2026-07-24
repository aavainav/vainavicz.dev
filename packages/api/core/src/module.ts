import { createConfig, IModule, IModuleInitializer } from "@shrub/core";
import { IClientType, ClientFactory } from "./client";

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
}