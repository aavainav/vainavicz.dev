import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";

export interface IDropzone<T = IImportablePerson | IImportableVehicle> {
    readonly id: string;
    readonly type: T;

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
    abstract readonly type: T;

    /**
     * Constructs a new instance of the dropzone class.
     */
    constructor() {
        this.id = crypto.randomUUID();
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