import { IFormCatalog, FormCatalogLoader } from "./form-catalog";
import { DemoFormModel } from "@forms/demo-form";

export namespace FormCatalogInitializer {
    export async function initialize(): Promise<IFormCatalog> {
        console.log("Initializing Form Catalog...");
        
        // TODO: Dynamically load catalog items. For now, we manually register a demo form.
        const formCatalog = await FormCatalogLoader
            .useCatalogItems([{ 
                name: "Demo Form",
                description: "A form used for demonstration purposes.",
                version: "1.0.0",
                model: DemoFormModel, 
                component: () => import("@forms/demo-form").then(m => m.FDemoForm),
                initialize: () => { /* No initialization needed for demo form */ }
            }])
            .load();

        // const demoForm = await formCatalog.get<DemoFormModel>(DemoFormModel, "1.0.0");

        console.log("Form Catalog initialized successfully.");

        return Promise.resolve(formCatalog);
    }
}