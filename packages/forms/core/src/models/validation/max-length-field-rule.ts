import FieldModel, { FieldType } from "../field";
import RuleModel, { IRule } from "./rule";
import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IMaxLengthFieldRule extends IRule {
    readonly minimumLength: number;
    readonly maximumLength: number;
}

export default class MaxLengthFieldRule extends RuleModel implements IMaxLengthFieldRule  {
    static readonly defaultMessage = "This field exceeds the maximum length of {maxLength} char(s).";
    readonly minimumLength: number;
    readonly maximumLength: number;

    constructor(minimumLength: number, maximumLength: number, message?: string, severity?: RuleViolationSeverity) {
        super(MaxLengthFieldRule.name, message ?? MaxLengthFieldRule.defaultMessage, severity);
        
        this.minimumLength = minimumLength;
        this.maximumLength = maximumLength;
    }

    validate(field: FieldModel<FieldType.String>): Array<IRuleViolation> {
        const valueLength = (field.value as string)?.length ?? 0;
        
        if (valueLength < this.minimumLength || valueLength > this.maximumLength) {
            return [{ field: field, message: this.message.replace("{maxLength}", this.maximumLength.toString()), severity: this.severity }];
        }
        
        return [];
    }
}