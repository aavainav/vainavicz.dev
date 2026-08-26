import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { withChanges } from "../utils/clone";

export type SectionModelConstructor<T> = new () => T;

export interface ISection extends IEntity<Definition> {
    readonly name: string;
}

export interface ISectionModel extends ISection {
    setName(name: string): this;
    get<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): TField;
}

/** Represents a model for a section within a page. */
export class SectionModel extends Entity<FieldDefinition<FieldModel<TValueType>>> implements ISectionModel {
    public readonly name: string;

    public setName(name: string): this {
        return withChanges(this, { name });
    }

    public get<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): TField {
        return super.get<TField>(fieldDefinition);
    }

    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }
}
