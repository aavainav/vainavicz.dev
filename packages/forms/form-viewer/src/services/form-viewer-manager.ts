import { ComponentType } from "react";
import { FormModel, Schema } from "@forms/core";
import { IFormCatalogItem } from "@forms/catalog";
import { FormFactory } from "../models/form-factory";

export interface IFormPackage<TForm extends FormModel = FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;
    readonly component: ComponentType<{ form: TForm; onChange: (form: TForm) => void }>;
}

/** Manages the lifecycle and operations of a form viewer, including loading forms based on catalog items. */
export namespace FormViewerManager {
    /** Loads a form based on the provided catalog item, registering its schema and initializing it. */
    export async function load<TForm extends FormModel>(catalogItem: IFormCatalogItem<TForm>): Promise<IFormPackage<TForm>> {
        const schema = new catalogItem.schema();
        FormModel.registerSchema(Schema.symbol, schema);

        const formFactory = new catalogItem.formFactory();
        const form = await formFactory.createForm().initialize();
        const component = await catalogItem.component();

        return { form, formFactory, component };
    }

    /** Unloads resources or performs cleanup operations for the form viewer manager. */
    export async function unload(): Promise<void> {
        return Promise.resolve();
    }
}
