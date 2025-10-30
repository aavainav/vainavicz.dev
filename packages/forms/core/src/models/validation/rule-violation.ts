import { IField } from "../field";

export enum RuleViolationSeverity {
    Error = 0,
    Warning = 1
}

export interface IRuleViolation {
    readonly field: IField;
    
    readonly message: string;
    readonly severity: RuleViolationSeverity;
}