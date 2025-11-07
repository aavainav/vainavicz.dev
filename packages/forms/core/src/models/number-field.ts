import { FieldModel, IField } from "./field";

type NumberValueType = number | number[];

export interface INumberField extends IField {
    readonly value: NumberValueType;
}

/**
 * Represents a model for a number field in a form.
 * 
 * This class extends the `FieldModel` with a specific type of `NumberValueType`
 * and implements the `INumberField` interface, providing functionality and structure
 * specific to number fields.
 * 
 * Use this model to define and manage the behavior and data of number fields
 * within a form.
 */
export class NumberFieldModel extends FieldModel<NumberValueType> implements INumberField {
    public readonly value: NumberValueType = 0;

    /**
     * Creates an instance of the NumberField class.
     *
     * @param field - The field configuration object implementing the `IField` interface.
     */
    constructor(field: IField) {
        super(field);
    }

    /**
     * Sets the default value for the number field model.
     */
    public setDefaultValue(): void {
        this.setValue(0);
    }
}