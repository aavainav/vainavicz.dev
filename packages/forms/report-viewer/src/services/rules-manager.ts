import { createService, Singleton } from "@shrub/core";
import { FormModel, IRulesManager, RuleCollection, RulesManager } from "@forms/core";

export const IRulesManagerFactory = createService<IRulesManagerFactory>("report-viewer-rules-manager-factory");

/** Defines a factory for creating rules managers for a given form. */
export interface IRulesManagerFactory {
    /** Creates the rule manager. */
    create(form: FormModel, ruleCollection?: RuleCollection): IRulesManager;
}

@Singleton
export class RulesManagerFactory implements IRulesManagerFactory {
    create(form: FormModel, ruleCollection?: RuleCollection): IRulesManager {
        return new RulesManager(form, ruleCollection);
    }
}
