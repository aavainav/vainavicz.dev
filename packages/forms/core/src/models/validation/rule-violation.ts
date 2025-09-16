import { FieldType, FieldTypeMap, IField } from "../field";

export interface IRuleViolation {
    readonly field: IField<FieldTypeMap[FieldType]>;
    readonly message: string;
}