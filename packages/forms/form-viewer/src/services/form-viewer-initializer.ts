import { IFormCatalogItem } from "@forms/catalog";
import { FormDefinition, FormModel, FormFactory } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        if (!catalogItem.ctor) {
            throw new Error("Catalog item constructor is not defined.");
        }

        const formDefinition = new FormDefinition<FormModel>("FormDefinition", catalogItem.ctor);
        console.log("Created form definition:", formDefinition);
        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        const form = formFactory.createForm();
        
        await form.initialize();

        console.log("Created form:", form);

        console.log("Form Viewer initialized successfully.");

        return form;
    }
}