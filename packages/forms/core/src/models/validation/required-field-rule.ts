import FieldModel, { FieldType } from "../field";
import RuleModel, { IRule } from "./rule";
import { IRuleViolation } from "./rule-violation";

export interface IRequiredFieldRule extends IRule {
}

export default class RequiredFieldRule extends RuleModel implements IRequiredFieldRule  {
    static readonly defaultMessage = "This field is required.";

    constructor(message?: string) {
        super(message ?? RequiredFieldRule.defaultMessage);
    }

    validate(field: FieldModel<FieldType.Unknown>): Array<IRuleViolation> {
        if (field.value === null || field.value === undefined || field.value === "") {
            return [{ field: field, message: this.message }];
        }
        
        return [];
    }
}       