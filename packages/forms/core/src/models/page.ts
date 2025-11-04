import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { SectionDefinition } from "./section-definition";
import { SectionModel } from "./section";
import { Mutable } from "../utilities/mutable"

export type PageModelConstructor<T> = new () => T;

export interface IPage extends IEntity<Definition> {
    readonly name: string;
    readonly description?: string;
}

export interface IPageModel extends IPage {
    initialize(): Promise<void>;
    get<TSection>(sectionDefinition: SectionDefinition): TSection;
    getFields<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField>;
    setName(name: string): void;
}

/**
 * Represents a model for a page, extending the `Entity` class with a specific type of `SectionDefinition`.
 * This class provides functionality to manage page-related data and operations.
 *
 * @template SectionDefinition - The type of section definitions associated with this page model.
 * @implements IPageModel
 */
export class PageModel extends Entity<SectionDefinition> implements IPageModel {
    public name: string;
    public description?: string;

    /**
     * Asynchronously initializes the page model.
     * This method can be used to perform any setup or initialization logic
     * required for the page model. Override this method if additional
     * initialization steps are needed.
     *
     * @returns A promise that resolves when the initialization is complete.
     */
    public async initialize(): Promise<void> {
        // Initialization logic if needed
    }

    /**
     * Retrieves a section of the specified type based on the provided section definition.
     *
     * @typeParam TSection - The type of the section to retrieve.
     * @param sectionDefinition - The definition of the section to retrieve.
     * @returns The section of the specified type.
     */
    public get<TSection>(sectionDefinition: SectionDefinition): TSection {
        return super.get<TSection>(sectionDefinition);
    }

    /**
     * Retrieves an array of fields of a specified type from the page based on the provided field definition.
     *
     * @template TField - The type of the fields to be retrieved.
     * @param fieldDefinition - The definition of the field, which specifies the criteria for selecting fields.
     * @returns An array of fields of the specified type that match the given field definition.
     */
    public getFields<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField> {
        return this.getFieldsInPage<TField>(fieldDefinition);
    }

    /**
     * Sets the name of the page.
     *
     * @param name - The new name to assign to the page.
     */
    public setName(name: string): void {
        (this as Mutable<IPageModel>).name = name;
    }
 
    /**
     * Registers a definition for a specific entity type.
     *
     * @template TDefinition - The type of the definition being registered.
     * @param ctor - The constructor of the entity for which the definition is being registered.
     * @param definition - The definition to be registered for the entity.
     */
    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }

    private getFieldsInPage<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField> {
        const fields: Array<TField> = [];

        const section = this.get<SectionModel>(fieldDefinition.getSectionDefinition());
        if (section) {
            fields.push(section.get<TField>(fieldDefinition));
        }
        return fields;
    }
}