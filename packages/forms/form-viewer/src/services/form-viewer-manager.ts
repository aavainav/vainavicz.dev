import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { FormManager, FormModel, FormModelConstructor, Schema, SchemaConstructor } from "@forms/core";

export interface IFormPackage {
    formManager: FormManager<FormModel>;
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
            throw new Error("Catalog item constructor is not a valid FormModelConstructor.");
        }

        if (!isValidConstructor(catalogItem.schema)) {
            throw new Error("Catalog item schema constructor is not a valid SchemaConstructor.");
        }

        const schema = new catalogItem.schema();
        FormModel.registerSchema(Schema.symbol, schema);

        const formFactory = new catalogItem.formFactory(catalogItem.ctor);
        const form = formFactory.createForm();
        const formManager = new FormManager<FormModel>(form, formFactory);

        await formManager.prefillForm({});

        return { formManager: formManager, component: await catalogItem.component() };
    }

    /**
     * Unloads resources or performs cleanup operations for the form viewer manager.
     *
     * @returns A promise that resolves when the unload operation is complete.
     */
    export async function unload(): Promise<void> {
        return Promise.resolve();
    }

    function isValidConstructor<TModel extends FormModel, TSchema extends Schema>(ctor: any): ctor is FormModelConstructor<TModel> | SchemaConstructor<TSchema> {
        return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
    }
}