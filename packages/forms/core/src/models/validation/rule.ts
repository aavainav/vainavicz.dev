import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

/** Defines a validation rule that can be used to validate a value. */
export interface IRule {
    /** The name of the rule. */
    readonly name: string;
    /** The message reported when the rule is violated. */
    readonly message: string;
    /** The severity reported when the rule is violated. */
    readonly severity: RuleViolationSeverity;

    /** Validates the given value, returning any resulting violations. */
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
