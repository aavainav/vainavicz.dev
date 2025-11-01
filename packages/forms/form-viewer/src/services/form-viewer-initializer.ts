import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { FormModel, FormFactory, FormDefinition, FormDefinitionConstructor, FormModelConstructor } from "@forms/core";
//import { ComponentDemoSchema } from "@forms/component-demo";
import { DemoFormSchema } from "@forms/demo-form";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<{ form: FormModel, factory: FormFactory<FormModel>, component: Component }> {
        if (!isValidConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        // TODO: Make this dynamic based on the catalog item.
        const schema = new DemoFormSchema();
        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);

        // Register the schema with the FormModel system. NOTE: Initializing the schema under the form model was causing circular dependency issues.
        FormModel.registerSchema(schema.name, schema);
        const form = formFactory.createForm();

        return { form: form, factory: formFactory, component: await catalogItem.component() };
    }
}

function isValidConstructor<
    TModel extends FormModel,
    TDefinition extends FormDefinition
>(ctor: any): ctor is FormModelConstructor<TModel> | FormDefinitionConstructor<TModel, TDefinition> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}