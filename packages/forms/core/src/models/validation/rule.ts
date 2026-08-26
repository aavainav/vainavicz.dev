import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IRule {
    readonly name: string;
    readonly message: string;
    readonly severity: RuleViolationSeverity;

    validate(value: any): Array<IRuleViolation>;
}

/** Represents an abstract validation rule that can be used to validate a value. */
export abstract class Rule implements IRule {
    static readonly defaultMessage: string;

    readonly name: string;
    readonly message: string;
    readonly severity: RuleViolationSeverity;

    constructor(name: string, message?: string, severity?: RuleViolationSeverity) {
        this.name = name;
        // TODO: "The field is invalid" doesn't sound like a good default message.
        this.message = message ?? "The field is invalid";
        this.severity = severity ?? RuleViolationSeverity.error;
    }

    abstract validate(value: any): Array<IRuleViolation>;
}
