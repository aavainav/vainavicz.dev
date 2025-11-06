import { IField } from "../field";

export enum RuleViolationSeverity {
    error = 0,
    warning = 1
}

export interface IRuleViolation {
    readonly field: IField;
    
    readonly message: string;
    readonly severity: RuleViolationSeverity;
}