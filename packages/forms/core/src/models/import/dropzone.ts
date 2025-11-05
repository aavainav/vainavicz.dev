import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";
import { FieldModel, TValueType } from "../field";
import { PageModel } from "../page";
import { SectionModel } from "../section";

export interface IDropzone<T = IImportablePerson | IImportableVehicle> {
    readonly id: string;
    readonly page: PageModel;
    readonly section: SectionModel;
    readonly fields: FieldModel<TValueType>[];

    readonly type: T;

    getFields(): FieldModel<TValueType>[];
    getPage(): PageModel;
    getSection(): SectionModel;
    onDrop(event: DragEvent): void;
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
    readonly id: string;
    readonly page: PageModel;
    readonly section: SectionModel;
    readonly fields: FieldModel<TValueType>[] = [];

    abstract readonly type: T;
    
    /**
     * Constructs a new instance of the Dropzone model.
     *
     * @param page - The page model to which this dropzone belongs.
     * @param section - The section model to which this dropzone belongs.
     * @param fields - An array of field models representing the fields within this dropzone.
     */
    constructor(page: PageModel, section: SectionModel, fields: FieldModel<TValueType>[]) {
        this.id = crypto.randomUUID();

        this.page = page;
        this.section = section;
        this.fields.push(...fields);
    }

    /**
     * Retrieves the fields within this dropzone.
     *
     * @returns {FieldModel<TValueType>[]} An array of field models.
     */
    getFields(): FieldModel<TValueType>[] {
        return this.fields;
    }

    /**
     * Retrieves the associated page model.
     *
     * @returns {PageModel} The page model instance.
     */
    getPage(): PageModel {
        return this.page;
    }

    /**
     * Retrieves the associated section model.
     *
     * @returns {SectionModel} The section model instance.
     */
    getSection(): SectionModel {
        return this.section;
    }

    /**
     * Handles the drop event for the dropzone.
     * This method must be implemented by subclasses to define the specific behavior
     * when an item is dropped onto the dropzone.
     *
     * @param event - The drag event containing information about the dropped item.
     */
    abstract onDrop(event: DragEvent): void;
}