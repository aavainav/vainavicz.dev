import { IFormCatalogItem } from "@forms/catalog";
import { FormDefinition, FormModel, FormFactory } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        if (!catalogItem.ctor) {
            throw new Error("Catalog item constructor is not defined.");
        }

        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        const form = formFactory.createForm();
        const formDefinition = new FormDefinition<FormModel>("FormDefinition", catalogItem.ctor);
        FormModel.registerDefinition(catalogItem.ctor, formDefinition);

        await form.initialize();

        console.log("Created form:", form);

        console.log("Form Viewer initialized successfully.");

        return form;
    }
}