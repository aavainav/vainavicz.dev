import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IRule {
    readonly name: string;
    readonly message: string;
    readonly severity: RuleViolationSeverity;

    validate(value: any): Array<IRuleViolation>;
}

/**
 * Represents an abstract validation rule that can be used to validate a value.
 * Subclasses must implement the `validate` method to define the specific validation logic.
 *
 * @abstract
 * @implements {IRule}
 */
export abstract class Rule implements IRule  {
    static readonly defaultMessage: string;

    readonly name: string;
    readonly message: string;
    readonly severity: RuleViolationSeverity;

    /**
     * Creates an instance of a validation rule.
     *
     * @param name - The name of the validation rule.
     * @param message - An optional custom message to display when the rule is violated. Defaults to "The field is invalid".
     * @param severity - An optional severity level of the rule violation. Defaults to `RuleViolationSeverity.Error`.
     */
    constructor(name: string, message?: string, severity?: RuleViolationSeverity) {
        this.name = name;
        // TODO: 'The field is invalid' doesn't sound like a good default message.
        this.message = message ?? "The field is invalid";
        this.severity = severity ?? RuleViolationSeverity.error;
    }

    /**
     * Validates the given value against the rule.
     *
     * @abstract
     * @param value - The value to validate.
     * @returns An array of `IRuleViolation` objects representing any violations found.
     */
    abstract validate(value: any): Array<IRuleViolation>;
}