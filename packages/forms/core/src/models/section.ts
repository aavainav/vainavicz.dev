import { Entity, IEntity } from "./entity";
import { FieldDefinition } from "./field-definition";
import { Mutable } from "../utilities/mutable";

export interface ISection extends IEntity {
    readonly name: string;
}

export interface ISectionModel extends ISection {
    name: string;
}

export class SectionModel extends Entity<FieldDefinition> implements ISectionModel {
    public name: string;

    public setName(name: string): void {
        (this as Mutable<ISectionModel>).name = name;
    }

    public get<TField>(fieldDefinition: FieldDefinition): TField {
        return super.get<TField>(fieldDefinition);
    }
}