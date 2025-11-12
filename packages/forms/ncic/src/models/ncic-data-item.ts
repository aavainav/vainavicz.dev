import { IDraggableItem, IImportablePerson, IImportableVehicle, DraggableItemType } from "@forms/core";

// This type is used to represent the type of NCIC data item, which can be either a person or a vehicle.
// Using DraggableItemType directly wasn't very descriptive in this context, so we create a specific type alias for clarity.
export type NcicDataItemType = DraggableItemType;

export interface INcicDataItem extends IDraggableItem<IImportablePerson | IImportableVehicle> {
}