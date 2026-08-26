import { ComponentType } from "react";
import { FormModel, Schema } from "@forms/core";
import { IFormCatalogItem } from "@forms/catalog";
import { FormFactory } from "../models/form-factory";

export interface IFormPackage<TForm extends FormModel = FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    readonly component: ComponentType<{ form: TForm; onChange: (form: TForm) => void }>;
}

/**
 * Manages the lifecycle and operations of a form viewer, including loading forms
 * based on catalog items and initializing them with schemas and data.
 */
export namespace FormViewerManager {
    /**
     * Loads a form based on the provided catalog item.
     *
     * @param catalogItem - The catalog item containing the form's schema and factory.
     * @returns A promise that resolves once the form has been created and initialized.
     */
    export async function load<TForm extends FormModel>(catalogItem: IFormCatalogItem<TForm>): Promise<IFormPackage<TForm>> {
        const schema = new catalogItem.schema();
        FormModel.registerSchema(Schema.symbol, schema);

        const formFactory = new catalogItem.formFactory();
        const form = await formFactory.createForm().initialize();
        const component = await catalogItem.component();

        return { form, formFactory, component };
    }

    /**
     * Unloads resources or performs cleanup operations for the form viewer manager.
     *
     * @returns A promise that resolves when the unload operation is complete.
     */
    export async function unload(): Promise<void> {
        return Promise.resolve();
    }
}
