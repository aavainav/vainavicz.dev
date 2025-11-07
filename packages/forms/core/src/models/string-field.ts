import { FieldModel, IField } from "./field";

type StringValueType = string | string[];

export interface IStringField extends IField {
    readonly value: StringValueType;
}

/**
 * Represents a model for a string field in a form.
 * 
 * This class extends the `FieldModel` with a specific type of `StringValueType`
 * and implements the `IStringField` interface, providing functionality specific
 * to string-based form fields.
 * 
 * Use this model to define and manage the behavior and properties of a string
 * field within a form.
 */
export class StringFieldModel extends FieldModel<StringValueType> implements IStringField {
    public readonly value: StringValueType = "";
    
    /**
     * Creates an instance of the StringField class.
     *
     * @param field - The field configuration object implementing the IField interface.
     */
    constructor(field: IField) {
        super(field);
    }

    /**
     * Sets the default value for the string field model.
     */
    public setDefaultValue(): void {
        this.setValue("");
    }
}