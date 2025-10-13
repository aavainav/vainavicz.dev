import { DemoFormModel } from "@forms/demo-form";
import { IFormCatalog, FormCatalogLoader } from "./services/form-catalog";

export namespace FormCatalogBootstrapper {
    export async function bootstrap(): Promise<IFormCatalog> {

        // TODO: Dynamically load catalog items. For now, we manually register a demo form.
        const formCatalog = await FormCatalogLoader
            .useCatalogItems([{ 
                name: "demo-form",
                description: "A form used for demonstration purposes.",
                version: "1.0.0",
                ctor: DemoFormModel, 
                component: () => import("@forms/demo-form").then(m => m.FDemoForm),
                initialize: () => { /* No initialization needed for demo form */ }
            }])
            .load();

        return Promise.resolve(formCatalog);
    }
}