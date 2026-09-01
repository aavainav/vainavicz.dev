import { FieldModel, TValueType } from "../field";
import { FieldDefinition } from "../field-definition";
import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

/** Defines a validation rule that can be used to validate a field. */
export interface IRule {
    /** The name of the rule. */
    readonly name: string;
    /** The definition of the field this rule validates. */
    readonly fieldDefinition: FieldDefinition<FieldModel<TValueType>>;
    /** The message reported when the rule is violated. */
    readonly message: string;
    /** The severity reported when the rule is violated. */
    readonly severity: RuleViolationSeverity;

    /** Validates the given field, returning any resulting violations. */
    validate(field: FieldModel<TValueType>): Array<IRuleViolation>;
}

/** Represents an abstract validation rule that can be used to validate a field. */
export abstract class Rule implements IRule {
    static readonly defaultMessage: string;

    readonly name: string;
    readonly fieldDefinition: FieldDefinition<FieldModel<TValueType>>;
    readonly message: string;
    readonly severity: RuleViolationSeverity;

    constructor(name: string, fieldDefinition: FieldDefinition<FieldModel<TValueType>>, message?: string, severity?: RuleViolationSeverity) {
        this.name = name;
        this.fieldDefinition = fieldDefinition;
        // TODO: "The field is invalid" doesn't sound like a good default message.
        this.message = message ?? "The field is invalid";
        this.severity = severity ?? RuleViolationSeverity.error;
    }

    abstract validate(field: FieldModel<TValueType>): Array<IRuleViolation>;
}
