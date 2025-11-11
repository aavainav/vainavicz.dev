import { FormModel } from "../models/form";
import { Rule } from "../models/validation/rule";
import { RuleCollection } from "../models/validation/rule-collection";
import { IRuleCollectionConfiguration } from "../models/validation/rule-collection-configuration";
import { ViolationCollection } from "../models/validation/violation-collection";

type RuleConstructor<T> = new (...args: any[]) => T;

export interface IRulesManager {
    readonly form: FormModel;
    readonly violationCollection: ViolationCollection;
    readonly ruleCollection: RuleCollection;

    addRuleCollection(ruleCollection: RuleCollection): void;
    getRuleCollection(): RuleCollection;
    getTypeByName(name: string): RuleConstructor<Rule>;
    getViolationCollection(): ViolationCollection;
    loadConfiguration(config: IRuleCollectionConfiguration): Promise<void>;
    validate(): void;
}

/**
 * A decorator function used to register a validation rule by associating a name with a rule constructor.
 * This allows the rule to be stored in the `RulesManager` type registry for later retrieval.
 *
 * @param name - The unique name to associate with the rule constructor.
 * @returns A decorator function that registers the given rule constructor in the `RulesManager` type registry.
 * 
 * @template T - The type of the rule constructor, which extends `RuleConstructor<Rule>`.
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
 *
 * @implements {IRulesManager}
 */
export class RulesManager implements IRulesManager {
    public static readonly typeRegistry: Map<string, RuleConstructor<Rule>> = new Map<string, RuleConstructor<Rule>>();

    readonly form: FormModel;

    readonly violationCollection: ViolationCollection;
    readonly ruleCollection: RuleCollection;

    /**
     * Creates an instance of the RulesManager class.
     *
     * @param form - The form instance that the rules manager will operate on.
     * @param ruleCollection - A collection of validation rules to be managed.
     */
    constructor(form: FormModel) {
        this.form = form;
 
        this.violationCollection = new ViolationCollection();
    }

    /**
     * Adds a collection of validation rules to the current rules manager.
     *
     * @param ruleCollection - The collection of validation rules to be added.
     */
    public addRuleCollection(ruleCollection: RuleCollection): void {
        this.ruleCollection.addRuleCollection(ruleCollection);
    }

    /**
     * Retrieves the collection of validation rules managed by this instance.
     *
     * @returns {RuleCollection} The collection of validation rules.
     */
    public getRuleCollection(): RuleCollection {
        return this.ruleCollection;
    }

    /**
     * Retrieves the rule type associated with the specified name from the rule type registry.
     *
     * @param name - The name of the rule type to retrieve.
     * @returns The constructor of the rule type associated with the given name.
     * @throws {Error} If no rule type with the specified name is found in the registry.
     */
    public getTypeByName(name: string): RuleConstructor<Rule> {
        const type = RulesManager.typeRegistry.get(name);
        if (!type) {
            throw new Error(`Rule type with name '${name}' not found in the registry.`);
        }

        return type;
    }

    /**
     * Retrieves the collection of validation rule violations.
     *
     * @returns {ViolationCollection} The collection of violations.
     */
    public getViolationCollection(): ViolationCollection {
        return this.violationCollection;
    }

    public async loadConfiguration(config: IRuleCollectionConfiguration): Promise<void> {
    }

    /**
     * Validates the rules in the rule collection.
     * This method triggers the validation logic for all the rules
     * managed by the `ruleCollection` instance.
     */
    public validate(): void {
        this.ruleCollection.validate();
    }
}