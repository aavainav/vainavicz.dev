import { IRuleCollectionConfiguration } from "./rule-collection-configuration";
import { IRuleConfiguration } from "./rule-configuration";

export interface IRuleCollectionConfigurationManager {
    readonly configuration: Map<string, IRuleCollectionConfiguration>;

    parseConfiguration(): void;
}

export class RuleCollectionConfigurationManager implements IRuleCollectionConfigurationManager {
    readonly configuration: Map<string, IRuleCollectionConfiguration> = new Map<string, IRuleCollectionConfiguration>();

    parseConfiguration(): void {
        JSON.parse(localStorage.getItem("ruleCollectionConfigurations") || "[]").forEach((configData: IRuleConfiguration) => {
            const ruleType = configData.ruleType;
            if (!ruleType) {
                throw new Error(`Invalid rule type: ${configData.ruleType}`);
            }
        });
    }
}