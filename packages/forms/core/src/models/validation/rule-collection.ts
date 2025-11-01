import { Rule } from "./rule";

export interface IRuleCollection {
    addRule(rule: Rule): void;
    addRuleCollection(ruleCollection: RuleCollection): void;
    getRules(): Array<Rule>;
}

/**
 * Represents a collection of validation rules that can be managed and validated as a group.
 * This abstract class provides methods to add individual rules, combine rule collections,
 * retrieve the list of rules, and validate all rules in the collection.
 */
export abstract class RuleCollection implements IRuleCollection {
    private rules: Array<Rule> = [];

    /**
     * Creates an instance of the RuleCollection class.
     *
     * @param rules - An array of `Rule` objects to initialize the collection with.
     */
    constructor(rules: Array<Rule>) {
        this.rules.push(...rules);
    }

    /**
     * Adds a validation rule to the collection.
     *
     * @param rule - The validation rule to be added.
     */
    public addRule(rule: Rule): void {
        this.rules.push(rule);
    }

    /**
     * Adds a collection of validation rules to the current rule collection.
     *
     * @param ruleCollection - The `RuleCollection` instance containing the rules to be added.
     */
    public addRuleCollection(ruleCollection: RuleCollection): void {
        this.rules.concat(ruleCollection.getRules());
    }

    /**
     * Retrieves the collection of validation rules.
     *
     * @returns {Array<Rule>} An array of validation rules.
     */
    public getRules(): Array<Rule> {
        return this.rules;
    }

    /**
     * Validates all the rules in the collection.
     * Iterates through each rule and invokes its `validate` method.
     * 
     * @remarks
     * This method assumes that the `rules` property is an iterable collection
     * of objects, each having a `validate` method that accepts a single argument.
     */
    public validate(): void {
        this.rules.forEach((rule) => {
            rule.validate(undefined);
        });
    }
}