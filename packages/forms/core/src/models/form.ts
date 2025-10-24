import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FormDefinition } from "./form-definition";
import { PageModel } from "./page";
import { PageCollection } from "./page-collection";
import { PageDefinition } from "./page-definition";

export type FormModelConstructor<TForm extends FormModel> = new () => TForm;
export type TFormType = "crash" | "citation" | "none";

export interface IForm {
    readonly name: string;
    readonly description?: string;
    readonly type: TFormType;
    readonly version: string;
}

export interface IFormModel extends IEntity<PageDefinition> {
    readonly name: string;
    readonly description?: string;
    readonly version: string;
    readonly type: TFormType;

    initialize(): Promise<void>;
}

/**
 * Represents a form model that extends the `Entity` class and provides functionality
 * for managing pages and their definitions within a form. This class is designed to
 * work with `PageDefinition` and `FormDefinition` to create and manage form structures.
 *
 * @template PageDefinition - The type of page definitions associated with this form.
 * @implements IFormModel - Interface that defines the structure of a form model.
 */
export class FormModel extends Entity<PageDefinition> implements IFormModel {
    public name: string;
    public description?: string;
    public version: string = "";
    public type: TFormType = "none";
    
    /**
     * Initializes the form by processing its definitions and creating pages
     * for any definitions that are instances of `PageDefinition`.
     * 
     * This method iterates through the form's definitions, and for each
     * `PageDefinition`, it creates a corresponding page and adds it to the form.
     * 
     * @returns A promise that resolves when the initialization process is complete.
     */
    public async initialize(): Promise<void> {
        this.getDefinitions().forEach(definition => {
            if (definition instanceof PageDefinition) {
                const page = definition.createPage(this);

                //page.initialize();
                this.addPage(page, definition);
            }
        });
    }

    /**
     * Adds a page to the specified page collection.
     *
     * @param page - The page to be added, represented as an instance of `PageModel`.
     * @param pageDefinition - The definition of the page collection where the page will be added.
     * @throws {Error} Throws an error if the page collection for the specified page definition does not exist.
     */
    public addPage(page: PageModel, pageDefinition: PageDefinition): void {
        const pageCollection = this.get<PageCollection>(pageDefinition);
        if (!pageCollection) {
            throw new Error("A page collection for the specified page definition does not exist.");
        }

        pageCollection.add(page);
    }

    /**
     * Retrieves a value of the specified type associated with the given page definition.
     *
     * @typeParam TValue - The type of the value to retrieve.
     * @param pageDefinition - The definition of the page for which the value is being retrieved.
     * @returns The value of the specified type associated with the given page definition.
     */
    public get<TValue>(pageDefinition: PageDefinition): TValue {
        return super.get<TValue>(pageDefinition);
    }

    /**
     * Retrieves the form definition associated with the current instance.
     * 
     * @returns The form definition of type `FormDefinition<FormModel>`.
     * 
     * @throws {Error} Throws an error if the `definition` is not an instance of `FormDefinition<FormModel>`.
     */
    public getDefinition(): FormDefinition<FormModel> {
        if (this.definition instanceof FormDefinition) {
            return this.definition;
        }

        throw new Error("Definition is not a FormDefinition<FormModel>");
    }

    /**
     * Registers a definition for a specific entity type.
     *
     * @template TDefinition - The type of the definition being registered.
     * @param ctor - The constructor of the entity for which the definition is being registered.
     * @param definition - The definition object that describes the entity.
     */
    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }
}