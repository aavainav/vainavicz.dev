import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { Mutable } from "../utilities/mutable";

export type SectionModelConstructor<T> = new () => T;

export interface ISection extends IEntity<Definition> {
    readonly name: string;
}

export interface ISectionModel extends ISection {
    name: string;
}

/**
 * Represents a model for a section that extends the `Entity` class with a generic type of `FieldDefinition`.
 * This class provides functionality to manage the name of the section and retrieve field values.
 *
 * @template FieldDefinition - The type of field definitions associated with the section.
 * @extends Entity<FieldDefinition>
 * @implements ISectionModel
 */
export class SectionModel extends Entity<FieldDefinition<FieldModel<TValueType>>> implements ISectionModel {
    public name: string;

    public setName(name: string): void {
        (this as Mutable<ISectionModel>).name = name;
    }

    public get<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): TField {
        return super.get<TField>(fieldDefinition);
    }

    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }
}