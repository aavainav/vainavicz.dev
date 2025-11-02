import { IService } from "@forms/services";
import { IRuleCollectionConfiguration } from "../models/rule-collection-configuration";

export interface IValidationService extends IService {
    getValidationRules(): Promise<IRuleCollectionConfiguration>;
}

export class ValidationService implements IValidationService {
    public name: string = "validation-service";

    constructor() { }

    public async getValidationRules(): Promise<IRuleCollectionConfiguration> {
        // TODO: Implement retrieval of validation rules
        return {} as IRuleCollectionConfiguration;
    }
}