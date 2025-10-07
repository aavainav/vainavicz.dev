import { 
    createConfig,
    CoreConfiguration,
    IConfiguration,
    IConfigurationInitializer,
    IConfigurationConfigurator } from "@forms/core";

export const IFormViewerConfiguration = createConfig<IFormViewerConfiguration>();
export interface IFormViewerConfiguration {  
}

export class FormViewerConfiguration implements IConfiguration {
    readonly name: string = "form-viewer";
    readonly dependencies = [
        CoreConfiguration
    ]

    initialize?(init: IConfigurationInitializer): void { 
        init.config(IFormViewerConfiguration).register((configurator: IConfigurationConfigurator) => ({

        }));
    }
} 