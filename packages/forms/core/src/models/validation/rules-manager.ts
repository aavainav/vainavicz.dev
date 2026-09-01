import { FormModel } from "../form";
import { Rule } from "./rule";
import { RuleCollection } from "./rule-collection";
import { ViolationCollection } from "./violation-collection";

type RuleConstructor<T> = new (...args: any[]) => T;

export interface IRulesManager {
    /** The form model that this rules manager is associated with. */
    readonly form: FormModel;
    /** The collection of violations for the form. */
    readonly violationCollection: ViolationCollection;
    /** The collection of rules that help validate the form. */
    readonly ruleCollection: RuleCollection;

    /** Adds a collection of rules to this manager. */
    addRuleCollection(ruleCollection: RuleCollection): void;
    /** Gets the collection of rules. */
    getRuleCollection(): RuleCollection;
    /** Gets the rule type by name. */
    getTypeByName(name: string): RuleConstructor<Rule>;
    /** Gets the violation collection. */
    getViolationCollection(): ViolationCollection;
    /** Validates the current form against the rule collection. */
    validate(): void;
}

/**
 * A decorator function used to register a validation rule by associating a name with a rule constructor.
 * This allows the rule to be stored in the `RulesManager` type registry for later retrieval.
 */
export function RegisterRule(name: string) {
    return function <T extends RuleConstructor<Rule>>(target: T) {
        RulesManager.typeRegistry.set(name, target);
    };
}

/**
 * The `RulesManager` class is responsible for managing validation rules and their associated violations
 * for a given form. It provides methods to validate fields, manage rule violations, and interact with
 * the form's structure.
 */
export class RulesManager implements IRulesManager {
    public static readonly typeRegistry: Map<string, RuleConstructor<Rule>> = new Map<string, RuleConstructor<Rule>>();

    readonly form: FormModel;

    violationCollection: ViolationCollection;
    ruleCollection: RuleCollection;

    constructor(form: FormModel, ruleCollection: RuleCollection = new RuleCollection([])) {
        this.form = form;
        this.ruleCollection = ruleCollection;
        this.violationCollection = new ViolationCollection();
    }

    public addRuleCollection(ruleCollection: RuleCollection): void {
        this.ruleCollection = this.ruleCollection.addRuleCollection(ruleCollection);
    }

    public getRuleCollection(): RuleCollection {
        return this.ruleCollection;
    }

    public getTypeByName(name: string): RuleConstructor<Rule> {
        const type = RulesManager.typeRegistry.get(name);
        if (!type) {
            throw new Error(`Rule type with name '${name}' not found in the registry.`);
        }

        return type;
    }

    public getViolationCollection(): ViolationCollection {
        return this.violationCollection;
    }

    public validate(): void {
        let violationCollection = new ViolationCollection();

        for (const rule of this.ruleCollection.getRules()) {
            const fieldsByPage = this.form.getFields(rule.fieldDefinition);

            for (const fields of fieldsByPage.values()) {
                for (const field of fields) {
                    for (const violation of rule.validate(field)) {
                        violationCollection = violationCollection.addViolation(violation);
                    }
                }
            }
        }

        this.violationCollection = violationCollection;
    }
}
