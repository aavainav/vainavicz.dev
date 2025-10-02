import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";

export interface IDropzone<T = IImportablePerson | IImportableVehicle> {
    readonly id: string;
    readonly type: T;

    onDrop(event: DragEvent): void;
}

export default abstract class Dropzone<T = IImportablePerson | IImportableVehicle> implements IDropzone<T> {
    readonly id: string;
    abstract readonly type: T;

    constructor() {
        this.id = crypto.randomUUID();
    }

    abstract onDrop(event: DragEvent): void;
}