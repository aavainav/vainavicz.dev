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

    constructor() {
        this.id = crypto.randomUUID();
    }

    abstract onDrop(event: DragEvent): void;
}