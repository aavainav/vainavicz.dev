import { FieldType, FieldTypeMap, IField } from "../field";

export enum RuleViolationSeverity {
    Error = "error",
    Warning = "warning"
}

export interface IRuleViolation {
    readonly field: IField<FieldTypeMap[FieldType]>;
    readonly message: string;
    readonly severity: RuleViolationSeverity;
}