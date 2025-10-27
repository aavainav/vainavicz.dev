import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { FormModel, FormFactory, FormDefinition, FormDefinitionConstructor, FormModelConstructor } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<{ model: FormModel, definition: FormDefinition, component: Component }> {
        if (!isValidConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        if (!isValidConstructor(catalogItem.definitionCtor)) {
            throw new Error("Catalog item definition constructor is not a valid FormDefinitionConstructor.");
        }

        const formFactory = new FormFactory<FormModel, FormDefinition<FormModel>>(catalogItem.ctor, catalogItem.definitionCtor);

        const { form: form, definition: formDefinition } = formFactory.createForm();

        return { model: form, definition: formDefinition, component: await catalogItem.component() };
    }
}

function isValidConstructor<
    TModel extends FormModel,
    TDefinition extends FormDefinition
>(ctor: any): ctor is FormModelConstructor<TModel> | FormDefinitionConstructor<TModel, TDefinition> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}