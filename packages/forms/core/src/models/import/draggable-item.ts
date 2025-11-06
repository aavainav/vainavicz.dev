import { IImportablePerson } from "./importable-person";
import { IImportableVehicle } from "./importable-vehicle";

type IDraggableItemType = "person" | "vehicle";

export interface IDraggableItem<TData = IImportablePerson | IImportableVehicle> {
    readonly id: string;
    readonly type: IDraggableItemType;
    readonly data: TData;
}