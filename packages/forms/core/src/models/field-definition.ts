import { IDefinition, Definition } from "./definition";
import { FieldModel } from "./field";
import { SectionModel } from "./section";
import { SectionDefinition } from "./section-definition";

export type TValueType = string | number | boolean | any;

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
export class FieldDefinition<TField extends FieldModel = FieldModel> extends Definition implements IFieldDefinition {
    public readonly isEnabled: boolean = true;
    public readonly isDeprecated: boolean = false;

    constructor(name: string, sectionDefinition: SectionDefinition<SectionModel>) {
        super(
            name,
            sectionDefinition
        );

        sectionDefinition.registerField(this);
    }

    public createNew(): FieldModel {
        return new FieldModel({ id: crypto.randomUUID(), name: "", value: null, isDirty: false }) as TField;
    }
}