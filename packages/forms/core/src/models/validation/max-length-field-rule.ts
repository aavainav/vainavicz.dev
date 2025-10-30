import { FieldModel, TValueType } from "../field";
import { IRule, Rule } from "./rule";
import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IMaxLengthFieldRule extends IRule {
    readonly minimumLength: number;
    readonly maximumLength: number;
}

/**
 * Represents a validation rule that enforces a maximum and minimum length constraint on a field's value.
 * This rule checks whether the length of a field's value falls within the specified range.
 *
 * @template TValueType - The type of the field's value.
 * 
 * @extends Rule
 * @implements IMaxLengthFieldRule
 */
export class MaxLengthFieldRule extends Rule implements IMaxLengthFieldRule  {
    static readonly defaultMessage = "This field exceeds the maximum length of {maxLength} char(s).";
    readonly minimumLength: number;
    readonly maximumLength: number;

    constructor(minimumLength: number, maximumLength: number, message?: string, severity?: RuleViolationSeverity) {
        super(MaxLengthFieldRule.name, message ?? MaxLengthFieldRule.defaultMessage, severity);
        
        this.minimumLength = minimumLength;
        this.maximumLength = maximumLength;
    }

    validate(field: FieldModel<TValueType>): Array<IRuleViolation> {
        const valueLength = (field.value as string)?.length ?? 0;
        
        if (valueLength < this.minimumLength || valueLength > this.maximumLength) {
            return [{ field: field, message: this.message.replace("{maxLength}", this.maximumLength.toString()), severity: this.severity }];
        }
        
        return [];
    }
}