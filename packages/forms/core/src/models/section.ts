import { Entity, IEntity } from "./entity";

export interface ISection {
    readonly id: string;
    readonly pageId: string;
    readonly name: string;
    readonly [key: string]: unknown;
}

export interface ISectionAttributes extends Omit<ISection, "id" | "revision"> {
}

export interface ISectionModelAttributes extends ISection {
}

export interface ISectionModel extends IEntity<ISectionModelAttributes> {
    id: string;
    pageId: string;
    name: string;
    [key: string]: unknown;
}

export class SectionModel extends Entity<ISectionModelAttributes> implements ISectionModel {
    public id: string;
    public pageId: string;
    public name: string;
    readonly [key: string]: unknown;

    constructor(section: ISection) {
        super(section.id || crypto.randomUUID());

        this.id = section.id;
        this.pageId = section.pageId;
        this.name = section.name;
    }

    registerAttribute(key: string, value: unknown): void {
        if (key in this) {
            throw new Error(`Attribute "${key}" already exists on SectionModel.`);
        }
        (this as any)[key] = value;
    }
}