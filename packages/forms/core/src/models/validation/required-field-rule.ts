import FieldModel, { FieldType } from "../field";
import RuleModel, { IRule } from "./rule";
import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IRequiredFieldRule extends IRule {
}

export default class RequiredFieldRule extends RuleModel implements IRequiredFieldRule  {
    static readonly defaultMessage = "This field is required.";

    constructor(message?: string, severity?: RuleViolationSeverity) {
        super(RequiredFieldRule.name, message ?? RequiredFieldRule.defaultMessage, severity);
    }

    validate(field: FieldModel<FieldType.Unknown>): Array<IRuleViolation> {
        if (field.isEmpty) {
            return [{ field: field, message: this.message, severity: this.severity }];
        }

        return [];
    }
}