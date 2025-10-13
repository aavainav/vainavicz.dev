import { ServiceRegistry } from "@forms/core";
import { DemoFormModel } from "@forms/demo-form";
import { IFormCatalog, FormCatalogLoader } from "./form-catalog";

export namespace FormCatalogInitializer {
    export async function initialize(): Promise<IFormCatalog> {
        console.log("Initializing Form Catalog...");
        
        // TODO: Dynamically load catalog items. For now, we manually register a demo form.
        const formCatalog = await FormCatalogLoader
            .useCatalogItems([{ 
                name: "Demo Form",
                description: "A form used for demonstration purposes.",
                version: "1.0.0",
                ctor: DemoFormModel, 
                component: () => import("@forms/demo-form").then(m => m.FDemoForm),
                initialize: () => { /* No initialization needed for demo form */ }
            }])
            .load();

        // Once the catalog is loaded, we must register it in the service registry.
        // This allows other parts of the application to access the form catalog.
        // TODO: Initialize registry at application startup if not already done.
        const serviceRegistry = ServiceRegistry.getInstance();
        // TODO: Initialize with a better key.
        serviceRegistry.registerService("FormCatalog", formCatalog);

        console.log("Form Catalog initialized successfully.");

        return Promise.resolve(formCatalog);
    }
}