import { IDraggableItem } from "./draggable-item";
import { IDropzone } from "./dropzone";
import { FieldModel, TValueType } from "../field";
import { PageModel } from "../page";
import { IImportablePerson, schema as ImportablePersonSchema } from "./importable-person";
import { IImportableVehicle, schema as ImportableVehicleSchema } from "./importable-vehicle";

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

    /**
     * Validates the dropzones on a page by checking if their type matches the type of the current dropzone.
     * If a match is found, the `isValid` property of the dropzone is set to `true`.
     *
     * @param currentDropzone - The dropzone to validate against other dropzones on the page.
     * @param page - The page model containing the dropzones to be validated.
     */
    public static validateDropzones(currentDropzone: IDropzone, page: PageModel): void {
        const dropzones = page.getDropzones();

        dropzones.forEach((dropzone) => {
            if (dropzone.type === currentDropzone.type) {
                dropzone.setIsValid(true);
            }
        });
    }

    /**
     * Determines if the provided `data` matches the type of the specified `type`.
     *
     * @param data - The draggable item to validate. It should contain a `data` property.
     * @param type - The type to compare against, which can be either `IImportablePerson` or `IImportableVehicle`.
     * @returns `true` if `data.data` matches the type of `type`, otherwise `false`.
     */
    public static isValidType<TData = IImportablePerson | IImportableVehicle>(data: IDraggableItem<TData>): boolean {
        if (data.type === "person") {
            return ImportablePersonSchema.safeParse(data.data).success;
        } 

        if (data.type === "vehicle") {
            return ImportableVehicleSchema.safeParse(data.data).success;
        }

        return false;
    }
}