import { createConfig, IModule } from "@shrub/core";

export const ICoreConfiguration = createConfig<ICoreConfiguration>();
export interface ICoreConfiguration {
    
}

/** Core module that provides support for configuring Api clients. */
export class CoreModule implements IModule {
    readonly name = "api-core";
    readonly dependencies = [];
}