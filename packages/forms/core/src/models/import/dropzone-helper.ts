import { FieldModel, TValueType } from "../field";

export interface IDropzoneHelper {
}

export class DropzoneHelper implements IDropzoneHelper {
    /**
     * Removes undefined values from the given record of fields.
     * This method iterates over the keys of the provided `fields` object
     * and deletes any key-value pair where the value is `undefined`.
     *
     * @typeParam TField - The type of the field, which extends `FieldModel<TValueType>`.
     * @param fields - A record of field objects where the keys are strings
     * and the values are either `TField` or `undefined`.
     */
    public static cleanFieldRecord<TField extends FieldModel<TValueType>>(fields: Record<string, TField | undefined>): Record<string, TField | undefined> {
        for (const key in fields) {
            const field = fields[key];

            if (field === undefined) {
                delete fields[key];
            }
        }

        return fields;
    }

    /**
     * Sets the value of a field if it is defined and the value is not undefined.
     *
     * @param field - The field model to set the value for.
     * @param value - The value to set.
     */
    public static setValue<TField extends FieldModel<TValueType>>(field: TField | undefined, value: TValueType | undefined): void {
        if (field && value !== undefined) {
            field.setValue(value);
        }
    }
}