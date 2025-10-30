import { FieldModel, TValueType } from "../field";
import { IRule, Rule } from "./rule";
import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IRequiredFieldRule extends IRule {
}

/**
 * Represents a validation rule that ensures a field is not empty.
 * This rule is typically used to enforce that a required field has a value.
 *
 * @extends Rule
 * @implements IRequiredFieldRule
 */
export default class RequiredFieldRule extends Rule implements IRequiredFieldRule  {
    static readonly defaultMessage = "This field is required.";

    constructor(message?: string, severity?: RuleViolationSeverity) {
        super(RequiredFieldRule.name, message ?? RequiredFieldRule.defaultMessage, severity);
    }

    validate(field: FieldModel<TValueType>): Array<IRuleViolation> {
        if (field.getIsEmpty()) {
            return [{ field: field, message: this.message, severity: this.severity }];
        }

        return [];
    }
}