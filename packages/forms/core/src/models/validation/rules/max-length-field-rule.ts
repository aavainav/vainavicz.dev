import { FieldModel, TValueType } from "../../field";
import { IRule, Rule } from "../rule";
import { RegisterRule } from "../../../services/rules-manager";
import { IRuleViolation, RuleViolationSeverity } from "../rule-violation";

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
@RegisterRule(MaxLengthFieldRule.name)
export class MaxLengthFieldRule extends Rule implements IMaxLengthFieldRule  {
    static readonly defaultMessage = "This field exceeds the maximum length of {maxLength} char(s).";
    readonly minimumLength: number;
    readonly maximumLength: number;

    /**
     * Creates an instance of the MaxLengthFieldRule.
     *
     * @param minimumLength - The minimum length allowed for the field.
     * @param maximumLength - The maximum length allowed for the field.
     * @param message - An optional custom message to display when the rule is violated.
     * @param severity - An optional severity level for the rule violation.
     */
    constructor(minimumLength: number, maximumLength: number, message?: string, severity?: RuleViolationSeverity) {
        super(MaxLengthFieldRule.name, message ?? MaxLengthFieldRule.defaultMessage, severity);
        
        this.minimumLength = minimumLength;
        this.maximumLength = maximumLength;
    }

    /**
     * Validates the length of the value of a given field against the specified minimum and maximum length constraints.
     * If the value's length is outside the allowed range, it returns an array containing a rule violation.
     * Otherwise, it returns an empty array.
     *
     * @template TValueType - The type of the field's value.
     * @param field - The field to validate, which contains the value to check.
     * @returns An array of rule violations if the value's length is invalid; otherwise, an empty array.
     */
    public validate(field: FieldModel<TValueType>): Array<IRuleViolation> {
        const valueLength = (field.value as string)?.length ?? 0;
        
        if (valueLength < this.minimumLength || valueLength > this.maximumLength) {
            return [{ field: field, message: this.message.replace("{maxLength}", this.maximumLength.toString()), severity: this.severity }];
        }
        
        return [];
    }
}