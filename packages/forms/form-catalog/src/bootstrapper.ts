import { ComponentDemoModel, ComponentDemoSchema, ComponentDemoFormFactory } from "@forms/component-demo";
import { DemoFormModel, DemoFormSchema, DemoFormFactory } from "@forms/demo-form";
import { S438FormModel, S438FormSchema, S438FormFactory } from "@forms/s438";
import { ServiceRegistry } from "@forms/service-registry";
import { FormCatalogLoader } from "./services/form-catalog";

export namespace FormCatalogBootstrapper {
    export async function bootstrap(): Promise<void> {

        // TODO: Dynamically load catalog items. For now, we manually register forms.
        const formCatalog = await FormCatalogLoader
            .useCatalogItems([{ 
                name: "component-demo",
                description: "A form used for component demonstration purposes.",
                version: "2025",
                ctor: ComponentDemoModel,
                schema: ComponentDemoSchema,
                formFactory: ComponentDemoFormFactory,
                component: () => import("@forms/component-demo").then(m => m.FComponentDemo),
                initialize: () => { /* No initialization needed for component demo */ }
            }, { 
                name: "demo-form",
                description: "A form used to demonstrate form features.",
                version: "2025",
                ctor: DemoFormModel,
                schema: DemoFormSchema,
                formFactory: DemoFormFactory,
                component: () => import("@forms/demo-form").then(m => m.FDemoForm),
                initialize: () => { /* No initialization needed for demo form */ }
            }, { 
                name: "s438-form",
                description: "The South Carolina S438 uniform traffic citation form.",
                version: "2025",
                ctor: S438FormModel,
                schema: S438FormSchema,
                formFactory: S438FormFactory,
                component: () => import("@forms/s438").then(m => m.FS438Form),
                initialize: () => { /* No initialization needed for s438 form */ }
            }])
            .load();

        const serviceRegistry = ServiceRegistry.get();
        serviceRegistry.registerService(formCatalog.name, formCatalog);

        return Promise.resolve();
    }
}