import { createConfig, ConfigurationLoader, CoreConfiguration, IConfigurationConfigurator } from "@forms/core";
import { DemoFormConfiguration } from "@forms/demo-form";

export const IFormViewerInitializerConfiguration = createConfig<IFormViewerInitializerConfiguration>();
export interface IFormViewerInitializerConfiguration {
    registerDefaultComponents: boolean;
}

export namespace FormViewerInitializer {
    export async function initialize(): Promise<void> {
        console.log("Initializing Form Viewer...");

        // load configurations.
        await ConfigurationLoader.load({
            configurations: [{
                name: "form-viewer-initializer",
                dependencies: [
                    CoreConfiguration,
                    DemoFormConfiguration
                ],
                initialize: (init) => init.config(IFormViewerInitializerConfiguration)
                    .register((configurator: IConfigurationConfigurator) => ({
                        registerDefaultComponents: true
                    }))
            }]
        });
        
        console.log("Form Viewer Initialized.");
    }
}