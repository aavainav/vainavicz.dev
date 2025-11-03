import { MaxLengthFieldRule } from "./rules/max-length-field-rule";
import { RequiredFieldRule } from "./rules/required-field-rule";

/**
 * A mapping of rule type names to their corresponding class constructors.
 * This type is used to define the relationship between validation rule identifiers
 * and their respective implementation classes.
 *
 */
export const ruleTypeMap: Array<any> = [
    // TODO: Enforce type safety here, instead of using 'any'
    MaxLengthFieldRule,
    RequiredFieldRule
];