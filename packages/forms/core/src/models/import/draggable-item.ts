import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";

export type DraggableItemType = "person" | "vehicle";

export interface IDraggableItem<TData = IImportablePerson | IImportableVehicle> {
    readonly id: string;
    readonly type: DraggableItemType;
    readonly data: TData;
}