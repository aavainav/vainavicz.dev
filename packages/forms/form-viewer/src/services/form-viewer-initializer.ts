import { IFormCatalogItem } from "@forms/catalog";
import { FormModel, FormFactory } from "@forms/core";
import { DemoFormFactory, DemoFormModel } from "@forms/demo-form";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        const formFactory = new FormFactory<DemoFormModel>(DemoFormModel);
        const form = formFactory.createForm();

        console.log("Created form:", form);

        console.log("Form Viewer initialized successfully.");

        return form;
    }
}