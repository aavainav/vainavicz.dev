import { Entity, EntityConstructor, IEntity } from "./entity";
import { SectionDefinition } from "./section-definition";
import { Mutable } from "../utilities/mutable"
import { Definition } from "./definition";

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

    public async initialize(): Promise<void> {
        // Initialization logic if needed
    }

    public setName(name: string): void {
        (this as Mutable<IPageModel>).name = name;
    }

    public get<TSection>(sectionDefinition: SectionDefinition): TSection {
        return super.get<TSection>(sectionDefinition);
    }
 
    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }
}