import { createConfig, 
    IConfiguration, 
    IConfigurationConfigurator,
    IConfigurationInitializer } from "@forms/core";

export const IDemoFormConfiguration = createConfig<IDemoFormConfiguration>();
export interface IDemoFormConfiguration {  
}

export class DemoFormConfiguration implements IConfiguration {
    readonly name: string = "demo-form-configuration";
    readonly dependencies: IConfiguration[] = [];

    initialize?(init: IConfigurationInitializer): void { 
        init.config(IDemoFormConfiguration).register((configurator: IConfigurationConfigurator) => ({
            
        }));
    }
}