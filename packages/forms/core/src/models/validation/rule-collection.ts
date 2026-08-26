import { Rule } from "./rule";

export interface IRuleCollection {
    readonly rules: ReadonlyArray<Rule>;

    addRule(rule: Rule): RuleCollection;
    addRuleCollection(ruleCollection: RuleCollection): RuleCollection;
    getRules(): Array<Rule>;
}

/** Represents an immutable collection of validation rules that can be managed as a group. */
export class RuleCollection implements IRuleCollection {
    public readonly rules: ReadonlyArray<Rule>;

    constructor(rules: ReadonlyArray<Rule> = []) {
        this.rules = rules;
    }

    public addRule(rule: Rule): RuleCollection {
        return new RuleCollection([...this.rules, rule]);
    }

    public addRuleCollection(ruleCollection: RuleCollection): RuleCollection {
        return new RuleCollection([...this.rules, ...ruleCollection.getRules()]);
    }

    public getRules(): Array<Rule> {
        return [...this.rules];
    }
}
