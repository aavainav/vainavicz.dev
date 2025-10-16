import { IFormCatalogItem } from "@forms/catalog";
import { EntityConstructor, FormModel, FormFactory } from "@forms/core";
import { DemoFormDefinition, DemoFormModel } from "@forms/demo-form";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        if (!catalogItem.ctor) {
            throw new Error("Catalog item constructor is not defined.");
        }

        const formDefinition = new DemoFormDefinition("demo-form", catalogItem.ctor as EntityConstructor<DemoFormModel>);
        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        const form = formFactory.createForm(formDefinition);

        await form.initialize();

        console.log("Created form:", form);

        console.log("Form Viewer initialized successfully.");

        return form;
    }
}