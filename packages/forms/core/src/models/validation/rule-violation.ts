import { FieldType, FieldTypeMap, IField } from "../field";

export enum RuleViolationSeverity {
    Error = 0,
    Warning = 1
}

export interface IRuleViolation {
    readonly field: IField<FieldTypeMap[FieldType]>;
    readonly message: string;
    readonly severity: RuleViolationSeverity;
}