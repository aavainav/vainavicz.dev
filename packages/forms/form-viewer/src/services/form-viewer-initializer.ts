import { IFormCatalogItem } from "@forms/catalog";
import { EntityConstructor, FormModel, FormFactory, FormDefinition, FormDefinitionConstructor } from "@forms/core";

export namespace FormViewerInitializer {
    export async function initialize(catalogItem: IFormCatalogItem): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        if (!isEntityConstructor(catalogItem.ctor)) {
            throw new Error("Catalog item constructor is not a valid EntityConstructor.");
        }

        if (!isFormDefinitionConstructor(catalogItem.definitionCtor)) {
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

        return form;
    }
}

function isEntityConstructor<TDefinition extends FormDefinition>(ctor: any): ctor is EntityConstructor<TDefinition> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}

function isFormDefinitionConstructor<TDefinition extends FormDefinition>(ctor: any): ctor is FormDefinitionConstructor<TDefinition> {
    return typeof ctor === "function" && ctor.prototype && ctor.prototype.constructor === ctor;
}