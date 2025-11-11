import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";
import { DropzoneHelper } from "./dropzone-helper";
import { FieldModel, TValueType } from "../field";
import { PageModel } from "../page";
import { SectionModel } from "../section";
import { Mutable } from "../../utilities/mutable";

export interface IDropzone<T = IImportablePerson | IImportableVehicle> {
    readonly name: string;
    readonly page: PageModel;
    readonly section: SectionModel;
    readonly fields: Record<string, FieldModel<TValueType> | undefined>;

    readonly type: T;

    getFields(): Record<string, FieldModel<TValueType> | undefined>;
    getIsValid(): boolean;
    getPage(): PageModel;
    getSection(): SectionModel;
    setIsValid(isValid: boolean): void;
    onDrop(data: IImportablePerson | IImportableVehicle): void;
}

/**
 * Represents an abstract base class for a dropzone, which handles drag-and-drop functionality
 * for a specific type of importable item.
 *
 * @template T - The type of item that can be handled by the dropzone. Defaults to `IImportablePerson | IImportableVehicle`.
 * 
 * @implements IDropzone<T>
 */
export abstract class Dropzone<T = IImportablePerson | IImportableVehicle> implements IDropzone<T> {
    public readonly name: string;
    public readonly page: PageModel;
    public readonly section: SectionModel;
    public readonly fields: Record<string, FieldModel<TValueType> | undefined> = {};
 
    abstract readonly type: T;
    public readonly isValid: boolean = true;
    
    /**
     * Constructs a new instance of the Dropzone model.
     *
     * @param page - The page model to which this dropzone belongs.
     * @param section - The section model to which this dropzone belongs.
     * @param fields - An array of field models representing the fields within this dropzone.
     */
    constructor(page: PageModel, section: SectionModel, fields: Record<string, FieldModel<TValueType> | undefined>) {
        this.page = page;
        this.section = section;
        
        this.fields = DropzoneHelper.cleanFieldRecord(fields);
    }

    /**
     * Retrieves the fields within this dropzone.
     *
     * @returns {Record<string, FieldModel<TValueType> | undefined>} A record of field models.
     */
    public getFields(): Record<string, FieldModel<TValueType> | undefined> {
        return this.fields;
    }

    /**
     * Retrieves the validity state of the dropzone.
     *
     * @returns {boolean} A boolean indicating whether the dropzone is valid.
     */
    public getIsValid(): boolean {
        return this.isValid;
    }

    /**
     * Retrieves the associated page model.
     *
     * @returns {PageModel} The page model instance.
     */
    public getPage(): PageModel {
        return this.page;
    }

    /**
     * Retrieves the associated section model.
     *
     * @returns {SectionModel} The section model instance.
     */
    public getSection(): SectionModel {
        return this.section;
    }

    /**
     * Sets the validity state of the dropzone.
     *
     * @param isValid - A boolean indicating whether the dropzone is valid.
     */
    public setIsValid(isValid: boolean): void {
        (this as Mutable<Dropzone>).isValid = isValid;
    }

    /**
     * Handles the drop event for the dropzone.
     * This method must be implemented by subclasses to define the specific behavior
     * when an item is dropped onto the dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    abstract onDrop(data: IImportablePerson | IImportableVehicle): void;

    /**
     * Clears all fields by resetting their values to their default state.
     * Iterates through each field in the `fields` object and invokes the `setDefaultValue` method
     * to restore the default value for that field.
     */
    protected clearFields(): void {
        for (const key in this.fields) {
            this.fields[key]?.setDefaultValue();
        }
    }
}