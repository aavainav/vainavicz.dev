import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { SectionDefinition } from "./section-definition";
import { SectionModel } from "./section";
import { Mutable } from "../utilities/mutable"
import { Dropzone } from "./import/dropzone";

export type PageModelConstructor<T extends PageModel> = new () => T;

export interface IPage extends IEntity<Definition> {
    readonly name: string;
    readonly description?: string;

    readonly dropzones: Map<string, Dropzone>;
}

export interface IPageModel extends IPage {
    initialize(): Promise<void>;
    get<TSection>(sectionDefinition: SectionDefinition): TSection;
    getDropzone<TDropzone extends Dropzone>(dropzoneId: string): TDropzone;
    getDropzones(): Array<Dropzone>;
    getFields<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField>;
    setDropzone<TDropzone extends Dropzone>(dropzoneId: string, dropzone: TDropzone): void;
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
    public readonly name: string;
    public readonly description?: string;

    public readonly dropzones: Map<string, Dropzone> = new Map<string, Dropzone>();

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
     * Retrieves a dropzone by its name.
     *
     * @template TDropzone - The specific type of the dropzone to retrieve.
     * @param name - The name of the dropzone to fetch.
     * @returns The dropzone instance of type `TDropzone`.
     * @throws {Error} If no dropzone with the specified name is found.
     */
    public getDropzone<TDropzone extends Dropzone>(name: string): TDropzone {
        if (!name) {
            throw new Error(`A dropzone name must be provided when fetching a dropzone from page ${this.name}.`);
        }

        const dropzone = this.dropzones.get(name) as TDropzone;
        if (!dropzone) {
            throw new Error(`Dropzone with name ${name} must be registered before accessing.`);
        }

        return dropzone;
    }

    /**
     * Retrieves all dropzones associated with the page.
     * 
     * @returns An array of dropzones.
     */
    public getDropzones(): Array<Dropzone> {
        return Array.from(this.dropzones.values());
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
     * Sets a dropzone in the current collection of dropzones.
     *
     * @template TDropzone - The name of the dropzone to be set.
     * @param dropzoneId - The unique identifier for the dropzone.
     * @param dropzone - The dropzone instance to associate with the given ID.
     */
    public setDropzone<TDropzone extends Dropzone>(name: string, dropzone: TDropzone): void {
        this.dropzones.set(name, dropzone);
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