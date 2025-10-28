import { IPersonData } from "./data/person-data";
import { IVehicleData } from "./data/vehicle-data";

export enum NcicDataItemType {
    Person,
    Vehicle
}

export interface INcicDataItem {
    readonly type: NcicDataItemType;
    readonly data: IPersonData | IVehicleData;
}