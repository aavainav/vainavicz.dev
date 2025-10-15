import { IFormCatalogItem } from "@forms/catalog";
import { FormModel, FormFactory } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        const form = formFactory.createForm();

        await form.initialize();

        console.log("Created form:", form);

        console.log("Form Viewer initialized successfully.");

        return form;
    }
}