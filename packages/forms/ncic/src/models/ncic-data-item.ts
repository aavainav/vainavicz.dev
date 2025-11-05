import { IImportablePerson, IImportableVehicle } from "@forms/core";

export enum NcicDataItemType {
    person = "person",
    vehicle = "vehicle",
}

export interface INcicDataItem {
    readonly type: NcicDataItemType;
    readonly data: IImportablePerson | IImportableVehicle;
}