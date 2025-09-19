import FieldModel, { FieldType, FieldTypeMap } from "./field";

export interface IFieldMapEntry {
    field: FieldModel<FieldTypeMap[FieldType]>;
    input: HTMLInputElement | null;
}