import { Entity, EntityConstructor, IEntity } from "./entity";
import { SectionDefinition } from "./section-definition";
import { Mutable } from "../utilities/mutable"
import { Definition } from "./definition";

export type PageModelConstructor<T> = new (page: IPage) => T;

export interface IPage extends IEntity<Definition> {
    readonly name: string;
    readonly description?: string;
}

export interface IPageModel extends IPage {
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

    constructor(page: IPage) {
        super();

        this.name = page.name;
        this.description = page.description;
    }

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
     * Sets the name of the page.
     *
     * @param name - The new name to assign to the page.
     */
    public setName(name: string): void {
        (this as Mutable<IPageModel>).name = name;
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
     * Registers a definition for a specific entity type.
     *
     * @template TDefinition - The type of the definition being registered.
     * @param ctor - The constructor of the entity for which the definition is being registered.
     * @param definition - The definition to be registered for the entity.
     */
    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }
}