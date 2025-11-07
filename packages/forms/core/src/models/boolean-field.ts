import { FieldModel, IField } from "./field";

type BooleanValueType = boolean | boolean[];

export interface IBooleanField extends IField {
    readonly value: BooleanValueType;
}

/**
 * Represents a model for a boolean field in a form.
 * 
 * This class extends the `FieldModel` with a specific type of `BooleanValueType`
 * and implements the `IBooleanField` interface, providing functionality specific
 * to boolean fields.
 * 
 * Use this model to define and manage the behavior and properties of a boolean
 * field within a form.
 */
export class BooleanFieldModel extends FieldModel<BooleanValueType> implements IBooleanField {
    public readonly value: BooleanValueType = false;

    /**
     * Creates an instance of the BooleanField class.
     *
     * @param field - The field configuration object implementing the IField interface.
     */
    constructor(field: IField) {
        super(field);
    }

    /**
     * Sets the default value for the boolean field model.
     */
    public setDefaultValue(): void {
        this.setValue(false);
    }
}