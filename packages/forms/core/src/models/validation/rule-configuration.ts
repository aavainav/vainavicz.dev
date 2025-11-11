import { Rule } from "@forms/core";

type RuleValueType = string | number | boolean;

export interface IRuleConfiguration<TConfig = Record<string, RuleValueType>> {
    ruleType: typeof Rule;
    config: TConfig;
}