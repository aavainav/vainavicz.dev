import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { FormModel, FormFactory, FormDefinition, FormDefinitionConstructor, FormModelConstructor } from "@forms/core";
//import { ComponentDemoSchema } from "@forms/component-demo";
import { DemoFormSchema } from "@forms/demo-form";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<{ form: FormModel, component: Component }> {
        if (!isValidConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        // NOTE: Registering the schema needs to come before creating the form.
        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        formFactory.registerSchema<DemoFormSchema>(DemoFormSchema);
        const form = formFactory.createForm();

        return { form: form, component: await catalogItem.component() };
    }
}

function isValidConstructor<
    TModel extends FormModel,
    TDefinition extends FormDefinition
>(ctor: any): ctor is FormModelConstructor<TModel> | FormDefinitionConstructor<TModel, TDefinition> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}