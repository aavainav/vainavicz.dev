import { EventEmitter } from "./event-emitter";
import { IDraggableItem } from "../models/import/draggable-item";
import { IImportablePerson } from "../models/import/importable-person";
import { IImportableVehicle } from "../models/import/importable-vehicle";

export interface DragAndDropEvents {
    "drag-start": IDraggableItem<IImportablePerson | IImportableVehicle>;
    "drag-end": { success: boolean };
}

export const dragAndDropEventsEmitter = new EventEmitter<DragAndDropEvents>();