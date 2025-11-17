import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { ISchema, Entity, FormFactory, FormManager, FormModel, FormModelConstructor, SchemaConstructor } from "@forms/core";

export interface IFormPackage {
    form: FormModel;
    formFactory: FormFactory<FormModel>;
    component: Component;
}

/**
 * Manages the lifecycle and operations of a form viewer, including loading forms
 * based on catalog items and initializing them with schemas and data.
 *
 * This class implements the `IFormViewerManager` interface and provides methods
 * to handle form-related operations such as loading, pre-filling, and managing forms.
 */
export namespace FormViewerManager {
    /**
     * Loads a form based on the provided catalog item.
     *
     * @param catalogItem - The catalog item containing the form constructor and schema.
     * @returns A promise that resolves when the form is successfully loaded.
     */
    export async function load(catalogItem: IFormCatalogItem): Promise<IFormPackage> {
        if (!isValidConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        if (!isValidConstructor(catalogItem.schema)) {
            throw new Error("Catalog item schema constructor is not a valid SchemaConstructor.");
        }

        const schema = new catalogItem.schema();
        FormModel.registerSchema(schema.name, schema);

        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        const form = formFactory.createForm();
        const formManager = new FormManager<FormModel>(form);

        await formManager.prefillForm({});

        return { form: form, formFactory: formFactory, component: await catalogItem.component() };
    }

    /**
     * Unloads the form viewer manager by clearing the entity definition registry.
     *
     * This function ensures that all entity definitions are removed from the registry,
     * effectively resetting the state. It is an asynchronous operation that returns
     * a resolved promise once the registry has been cleared.
     *
     * @returns {Promise<void>} A promise that resolves when the entity definition registry is cleared.
     */
    export async function unload(): Promise<void> {
        return Promise.resolve(Entity.clearDefinitionRegistry());
    }

    function isValidConstructor<TModel extends FormModel, TSchema extends ISchema>(ctor: any): ctor is FormModelConstructor<TModel> | SchemaConstructor<TSchema> {
        return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
    }
}