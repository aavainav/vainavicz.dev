import { IService } from "@forms/services";
import { IRuleCollectionConfiguration } from "../models/rule-collection-configuration";
import { RuleCollectionConfigurationManager } from "../models/rule-collection-configuration-manager";

export interface IValidationService extends IService {
    getValidationRules(): Promise<IRuleCollectionConfiguration>;
    loadConfiguration(): Promise<void>;
}

export class ValidationService implements IValidationService {
    public name: string = "validation-service";

    constructor() { }

    public async getValidationRules(): Promise<IRuleCollectionConfiguration> {
        // TODO: Implement retrieval of validation rules
        return {} as IRuleCollectionConfiguration;
    }

    public async loadConfiguration(): Promise<void> {
        const sampleConfig = {
            field: "agency-name",
            rules: [
                { rule: "RequiredFieldRule", parameters: {} },
                { rule: "MaxLengthFieldRule", parameters: { maxLength: 100 } }
            ]
        }
        const ruleCollectionConfigurationManager = new RuleCollectionConfigurationManager();

        await ruleCollectionConfigurationManager.parseConfiguration(sampleConfig);
    }
}