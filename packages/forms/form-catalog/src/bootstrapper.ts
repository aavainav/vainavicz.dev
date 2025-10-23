import { ComponentDemoModel, ComponentDemoDefinition } from "@forms/component-demo";
import { DemoFormModel, DemoFormDefinition } from "@forms/demo-form";
import { IFormCatalog, FormCatalogLoader } from "./services/form-catalog";

export namespace FormCatalogBootstrapper {
    export async function bootstrap(): Promise<IFormCatalog> {

        // TODO: Dynamically load catalog items. For now, we manually register a demo form and component demo.
        const formCatalog = await FormCatalogLoader
            .useCatalogItems([{ 
                name: "component-demo",
                description: "A form used for component demonstration purposes.",
                version: "1.0.0",
                ctor: ComponentDemoModel,
                definitionCtor: ComponentDemoDefinition,
                component: () => import("@forms/component-demo").then(m => m.FComponentDemo),
                initialize: () => { /* No initialization needed for component demo */ }
            }, { 
                name: "demo-form",
                description: "A form used to demonstrate form features.",
                version: "1.0.0",
                ctor: DemoFormModel,
                // TODO: Pass form model generic type.
                definitionCtor: DemoFormDefinition,
                component: () => import("@forms/demo-form").then(m => m.FDemoForm),
                initialize: () => { /* No initialization needed for demo form */ }
            }])
            .load();

        return Promise.resolve(formCatalog);
    }
}