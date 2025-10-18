import { Entity, IEntity } from "./entity";
import { FieldDefinition } from "./field-definition";

export interface ISection extends IEntity {
    readonly id: string;
    readonly pageId: string;
    readonly name: string;
}

export interface ISectionModel extends ISection {
    id: string;
    pageId: string;
    name: string;
}

export class SectionModel extends Entity<FieldDefinition> implements ISectionModel {
    public id: string;
    public pageId: string;
    public name: string;

    constructor(section: ISection) {
        super(section.id || crypto.randomUUID());

        this.id = section.id;
        this.pageId = section.pageId;
        this.name = section.name;
    }

    public get<TField>(fieldDefinition: FieldDefinition): TField {
        return super.get<TField>(fieldDefinition);
    }
}