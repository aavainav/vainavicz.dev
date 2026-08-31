import { FieldModel, TValueType } from "../../field";
import { IRule, Rule } from "../rule";
import { IRuleViolation, RuleViolationSeverity } from "../rule-violation";

/** Defines a validation rule that ensures a field is not empty. */
export interface IRequiredFieldRule extends IRule {
}

// TODO: reintroduce @RegisterRule once a rules-manager service exists to register rule types with.
/** Represents a validation rule that ensures a field is not empty. */
export class RequiredFieldRule extends Rule implements IRequiredFieldRule  {
    static readonly defaultMessage = "This field is required.";

    constructor(message?: string, severity?: RuleViolationSeverity) {
        super(RequiredFieldRule.name, message ?? RequiredFieldRule.defaultMessage, severity);
    }

    public validate(field: FieldModel<TValueType>): Array<IRuleViolation> {
        if (field.getIsEmpty()) {
            return [{ field: field, message: this.message, severity: this.severity }];
        }

        return [];
    }
}
