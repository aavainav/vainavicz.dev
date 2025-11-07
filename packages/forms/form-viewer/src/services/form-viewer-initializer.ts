import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { ISchema, FormModel, FormFactory, FormModelConstructor, SchemaConstructor } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<{ form: FormModel, formFactory: FormFactory<FormModel>, component: Component }> {
        if (!isValidConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        if (!isValidConstructor(catalogItem.schema)) {
            throw new Error("Catalog item schema constructor is not a valid SchemaConstructor.");
        }

        // NOTE: Registering the schema needs to come before creating the form.
        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        formFactory.registerSchema(catalogItem.schema);
        const form = formFactory.createForm();

        return { form: form, formFactory: formFactory, component: await catalogItem.component() };
    }
}
 
function isValidConstructor<
    TModel extends FormModel,
    TSchema extends ISchema
>(ctor: any): ctor is FormModelConstructor<TModel> | SchemaConstructor<TSchema> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}