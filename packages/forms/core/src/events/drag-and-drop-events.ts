import { EventEmitter } from "./event-emitter";
import { IDraggableItem } from "../models/import/draggable-item";
import { IImportablePerson } from "../models/import/importable-person";
import { IImportableVehicle } from "../models/import/importable-vehicle";

export interface DragAndDropEvents {
    "drag-start": IDraggableItem<IImportablePerson | IImportableVehicle>;
    // TODO: use a more specific type for drag-end event?
    "drag-end": { success: boolean };
}

export const dragAndDropEventsEmitter = new EventEmitter<DragAndDropEvents>();