import { ComponentDemoModel } from "@forms/component-demo";
import { DemoFormModel } from "@forms/demo-form";
import { ServiceRegistry } from "@forms/services";
import { FormCatalogLoader } from "./services/form-catalog";

export namespace FormCatalogBootstrapper {
    export async function bootstrap(): Promise<void> {

        // TODO: Dynamically load catalog items. For now, we manually register a demo form and component demo.
        const formCatalog = await FormCatalogLoader
            .useCatalogItems([{ 
                name: "component-demo",
                description: "A form used for component demonstration purposes.",
                version: "1.0.0",
                ctor: ComponentDemoModel,
                component: () => import("@forms/component-demo").then(m => m.FComponentDemo),
                initialize: () => { /* No initialization needed for component demo */ }
            }, { 
                name: "demo-form",
                description: "A form used to demonstrate form features.",
                version: "1.0.0",
                ctor: DemoFormModel,
                component: () => import("@forms/demo-form").then(m => m.FDemoForm),
                initialize: () => { /* No initialization needed for demo form */ }
            }])
            .load();

        const serviceRegistry = ServiceRegistry.get();
        serviceRegistry.registerService(formCatalog.name, formCatalog);

        return Promise.resolve();
    }
}