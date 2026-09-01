import { FieldModel, IField, IOptionValue } from "./field";

const defaultValue: IOptionValue = { value: "", description: "" };

/** Defines the model of a code/description option field in a form. */
export interface IOptionField extends IField {
    readonly value: IOptionValue;
}

/** Represents a model for a code/description option field in a form. */
export class OptionFieldModel extends FieldModel<IOptionValue> implements IOptionField {
    public readonly value: IOptionValue = defaultValue;

    public setDefaultValue(): this {
        return this.setValue(defaultValue);
    }
}
