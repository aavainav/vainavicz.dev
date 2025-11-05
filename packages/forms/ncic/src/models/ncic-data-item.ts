import { IImportablePerson, IImportableVehicle } from "@forms/core";

export enum NcicDataItemType {
    person = "person",
    vehicle = "vehicle",
}

export interface INcicDataItem {
    readonly type: typeof IImportablePerson | typeof IImportableVehicle;
    readonly data: IImportablePerson | IImportableVehicle;
} 