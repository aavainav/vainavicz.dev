import { FieldModel, TValueType } from "../field";

export interface IDropzoneHelper {
}

export class DropzoneHelper implements IDropzoneHelper {
    // TODO: Implement drop zone data validation.
    public static validateDropzoneData<T>(data: any, requiredFields: (keyof T)[]): data is T {
        if (typeof data !== 'object' || data === null) {
            return false;
        }

        for (const field of requiredFields) {
            if (!(field in data)) {
                return false;
            }
        }
        
        return true;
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