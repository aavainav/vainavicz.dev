import { createConfig, 
    IConfiguration, 
    IConfigurationConfigurator,
    IConfigurationInitializer } from "@forms/core";

export const IDemoFormConfiguration = createConfig<IDemoFormConfiguration>();
export interface IDemoFormConfiguration {
    
}

export class DemoFormConfiguration implements IConfiguration {
    readonly id: string = crypto.randomUUID();
    readonly name: string = "Demo Form Configuration";

    initialize?(init: IConfigurationInitializer): void { 
        init.config(IDemoFormConfiguration).register((configurator: IConfigurationConfigurator) => ({
            
        }));
    }
}