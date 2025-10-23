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

    public createNew(): TField {
        return new this.ctor({ name: this.name, value: "" });
    }
} 