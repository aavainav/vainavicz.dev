export enum NcicDataItemType {
    Person,
    Vehicle
}

export interface INcicDataItem {
    readonly type: NcicDataItemType;
}