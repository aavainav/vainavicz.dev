import { IDefinition, Definition } from "./definition";
import { FieldModel, FieldModelConstructor } from "./field";
import { SectionModel } from "./section";
import { SectionDefinition } from "./section-definition";

export type TValueType = string | number | boolean | string[] | number[] | boolean[] | any;

export interface IFieldDefinition extends IDefinition {
    readonly isEnabled?: boolean; 
    readonly isDeprecated?: boolean;
}

/**
 * Represents the definition of a field within a section. This class extends the base `Definition` class
 * and provides additional properties and methods specific to fields.
 *
 * @template TField - The type of the field model, which extends `FieldModel`.
 * 
 * @extends Definition
 * @implements IFieldDefinition
 */
export class FieldDefinition<TField extends FieldModel<TValueType>> extends Definition implements IFieldDefinition {
    public readonly isEnabled: boolean = true;
    public readonly isDeprecated: boolean = false;

    /**
     * Constructs a new instance of the field definition.
     *
     * @param name - The name of the field.
     * @param sectionDefinition - The section definition to which this field belongs.
     * @param ctor - The constructor function for creating instances of the field model.
     */
    constructor(
        name: string, 
        sectionDefinition: SectionDefinition<SectionModel>, 
        private readonly ctor: FieldModelConstructor<TField>) {
        super(
            name,
            sectionDefinition
        );

        sectionDefinition.registerField(this);
    }

    /**
     * Creates a new instance of the field using the provided constructor.
     *
     * @returns A new instance of `TField` initialized with the current field's name
     *          and an empty string as its value.
     */
    public createNew(): TField {
        return new this.ctor({ name: this.name, value: "" });
    }
} 