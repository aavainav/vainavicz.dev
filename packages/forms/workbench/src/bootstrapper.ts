import { ServiceRegistry } from "@forms/services";

export interface IWorkbenchBootstrapperOptions {
    // Future options can be added here.
}

export namespace WorkbenchBootstrapper {
    /** Starts the workbench bootstrapper that will handle initializing and loading the workbench. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        // Initialize and register services.
        const serviceRegistry = ServiceRegistry.getInstance();
        serviceRegistry.registerService("form-catalog", await import("@forms/catalog").then(m => m.FormCatalogInitializer.initialize()));

        // Additional initialization logic can be added here.
        console.log("Workbench bootstrapper started with options:", options);
    }
}