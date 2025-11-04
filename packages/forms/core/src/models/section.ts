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

    setName(name: string): void;
    get<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): TField;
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

    /**
     * Sets the name of the section.
     *
     * @param name - The new name to assign to the section.
     */
    public setName(name: string): void {
        (this as Mutable<ISectionModel>).name = name;
    }

    /**
     * Retrieves the value of a field based on the provided field definition.
     *
     * @typeParam TField - The expected type of the field value to be returned.
     * @param fieldDefinition - The definition of the field to retrieve, which includes
     *                          metadata about the field and its value type.
     * @returns The value of the field cast to the specified type `TField`.
     */
    public get<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): TField {
        return super.get<TField>(fieldDefinition);
    }

    /**
     * Registers a definition for a specific entity constructor.
     *
     * @template TDefinition - The type of the definition being registered.
     * @param ctor - The constructor of the entity for which the definition is being registered.
     * @param definition - The definition object to associate with the entity constructor.
     */
    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }
}