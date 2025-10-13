import { FormCatalogBootstrapper} from "@forms/catalog";
import { ServiceRegistry } from "@forms/services";

export interface IWorkbenchBootstrapperOptions {
    // Future options can be added here.
}

export namespace WorkbenchBootstrapper {
    /** Starts the workbench bootstrapper that will handle initializing and loading the workbench. */
    export async function start(options: IWorkbenchBootstrapperOptions): Promise<void> {
        // Bootstrap other services as needed.
        const formCatalog = await FormCatalogBootstrapper.bootstrap();

        // Register services in a global service registry.
        const serviceRegistry = ServiceRegistry.create();
        serviceRegistry.registerService(formCatalog.name, formCatalog);

        // Additional initialization logic can be added here.
        console.log("Workbench bootstrapper started with options:", options);
    }
}