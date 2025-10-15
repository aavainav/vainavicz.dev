import { Entity, IEntity } from "./entity";
import { SectionDefinition } from "./section-definition";

// Utility type to make all properties of a type mutable (non-readonly)
//type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IPage {
    readonly id: string;
    readonly formId: string;
    readonly name: string;
    readonly description?: string;
}

export interface IPageAttributes extends Omit<IPage, "id" | "revision"> {
}

export interface IPageModelAttributes extends IPage {
}

export interface IPageModel extends IEntity<IPageModelAttributes> {
}

export class PageModel extends Entity<IPageModelAttributes, SectionDefinition<any>> implements IPageModel {
    public id: string;
    public formId: string;
    public name: string;
    public description?: string;

    constructor(page: IPage) {
        super(page.id || crypto.randomUUID());

        this.id = page.id;
        this.formId = page.formId;
        this.name = page.name;
        this.description = page.description;
    }

    public get<TSection>(sectionDefinition: SectionDefinition<any>): TSection {
        return super.get<TSection>(sectionDefinition);
    }
}