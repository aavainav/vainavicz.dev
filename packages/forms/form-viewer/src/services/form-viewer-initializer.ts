import { Component } from "vue";
import { IFormCatalogItem } from "@forms/catalog";
import { FormModel, FormFactory, FormDefinition, FormDefinitionConstructor, FormModelConstructor } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<{ definition: FormDefinition, component: Component }> {
        console.log("Initializing Form Viewer...");

        if (!isValidConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        if (!isValidConstructor(catalogItem.definitionCtor)) {
            throw new Error("Catalog item definition constructor is not a valid FormDefinitionConstructor.");
        }

        // Create form definition and form instance
        const formDefinition = new catalogItem.definitionCtor("FormDefinition", catalogItem.ctor);
        console.log("Created form definition:", formDefinition);
        const formFactory = new FormFactory<FormModel>(catalogItem.ctor);
        const form = formFactory.createForm(); 
        
        await form.initialize();

        console.log("Created form:", form);

        console.log("Form Viewer initialized successfully.");

        return { definition: formDefinition, component: await catalogItem.component() };
    }
}

function isValidConstructor<
    TModel extends FormModel,
    TDefinition extends FormDefinition
>(ctor: any): ctor is FormModelConstructor<TModel> | FormDefinitionConstructor<TModel, TDefinition> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}