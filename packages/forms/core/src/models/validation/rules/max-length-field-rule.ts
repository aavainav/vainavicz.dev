import { FieldModel, TValueType } from "../../field";
import { IRule, Rule } from "../rule";
import { IRuleViolation, RuleViolationSeverity } from "../rule-violation";

/** Defines a validation rule that enforces a minimum and maximum length constraint on a field's value. */
export interface IMaxLengthFieldRule extends IRule {
    /** The minimum allowed length of the field's value. */
    readonly minimumLength: number;
    /** The maximum allowed length of the field's value. */
    readonly maximumLength: number;
}

// TODO: reintroduce @RegisterRule once a rules-manager service exists to register rule types with.
/** Represents a validation rule that enforces a minimum and maximum length constraint on a field's value. */
export class MaxLengthFieldRule extends Rule implements IMaxLengthFieldRule  {
    static readonly defaultMessage = "This field exceeds the maximum length of {maxLength} char(s).";
    readonly minimumLength: number;
    readonly maximumLength: number;

    constructor(minimumLength: number, maximumLength: number, message?: string, severity?: RuleViolationSeverity) {
        super(MaxLengthFieldRule.name, message ?? MaxLengthFieldRule.defaultMessage, severity);

        this.minimumLength = minimumLength;
        this.maximumLength = maximumLength;
    }

    public validate(field: FieldModel<TValueType>): Array<IRuleViolation> {
        const valueLength = (field.value as string)?.length ?? 0;

        if (valueLength < this.minimumLength || valueLength > this.maximumLength) {
            return [{ field: field, message: this.message.replace("{maxLength}", this.maximumLength.toString()), severity: this.severity }];
        }

        return [];
    }
}
