import { ConfigurationLoader, createConfig } from "@forms/core";

export const IFormViewerInitializerConfiguration = createConfig<IFormViewerInitializerConfiguration>();
export interface IFormViewerInitializerConfiguration {
}

export namespace FormViewerInitializer {
    export async function initialize(): Promise<void> {
        await ConfigurationLoader.load({
            configurations: [{
                name: "form-viewer",
                dependencies: [],
                initialize: (init) => init.config(IFormViewerInitializerConfiguration)
            }]
        });
    }
}