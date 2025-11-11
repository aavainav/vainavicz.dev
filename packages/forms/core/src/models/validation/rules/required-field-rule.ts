import { FieldModel, TValueType } from "../../field";
import { IRule, Rule } from "../rule";
import { RegisterRule } from "../../../services/rules-manager";
import { IRuleViolation, RuleViolationSeverity } from "../rule-violation";

export interface IRequiredFieldRule extends IRule {
}

/**
 * Represents a validation rule that ensures a field is not empty.
 * This rule is typically used to enforce that a required field has a value.
 *
 * @extends Rule
 * @implements IRequiredFieldRule
 */
@RegisterRule(RequiredFieldRule.name)
export class RequiredFieldRule extends Rule implements IRequiredFieldRule  {
    static readonly defaultMessage = "This field is required.";

    /**
     * Constructs a new instance of the `RequiredFieldRule` class.
     *
     * @param message - An optional custom message to be used when the rule is violated.
     *                  If not provided, the default message will be used.
     * @param severity - An optional severity level of the rule violation.
     *                   If not provided, a default severity level will be applied.
     */
    constructor(message?: string, severity?: RuleViolationSeverity) {
        super(RequiredFieldRule.name, message ?? RequiredFieldRule.defaultMessage, severity);
    }

    /**
     * Validates the given field to check if it is empty.
     * If the field is empty, it returns an array containing a rule violation
     * with the associated field, message, and severity.
     * Otherwise, it returns an empty array.
     *
     * @param field - The field model to validate.
     * @returns An array of rule violations if the field is empty, or an empty array if valid.
     */
    public validate(field: FieldModel<TValueType>): Array<IRuleViolation> {
        if (field.getIsEmpty()) {
            return [{ field: field, message: this.message, severity: this.severity }];
        }

        return [];
    }
}