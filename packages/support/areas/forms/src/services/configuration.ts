import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService } from "@support/workbench";

import { formConfigurationSchema, FormConfiguration } from "../schemas";

export const IFormConfigurationService = createService<IFormConfigurationService>("area-form-configuration-service");

export interface IFormConfigurationService {
    /** Gets the specified configuration from the provided id. */
    getConfiguration: (formConfigurationId: number) => Promise<FormConfiguration>;
    /** Gets the full collection of form configurations. */
    getConfigurations: () => Promise<Array<FormConfiguration>>;
}

@Singleton
export class FormConfigurationService implements IFormConfigurationService {
    private readonly configurations: Map<number, FormConfiguration> = new Map<number, FormConfiguration>();
    private readonly parser = createParser<FormConfiguration>(formConfigurationSchema);

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService) {
    }

    async getConfiguration(formConfigurationId: number): Promise<FormConfiguration> {
        const cachedConfiguration = this.configurations.get(formConfigurationId);
        if (cachedConfiguration) {
            return cachedConfiguration;
        }

        const response = await this.clientService.getFormConfigurationById(formConfigurationId);

        if (!response.success) {
            throw new Error(`There was an error fetching form configuration id: ${formConfigurationId}. The following error was returned: ${response.error}`);
        }

        if (!response.result) {
            throw new Error(`Form configuration id: ${formConfigurationId} returned successfully but contained no result data.`);
        }

        const parseResult = this.parser.parse(response.result.data);
        if (!parseResult.success) {
            throw new Error(`Failed to parse the configuration for id: ${formConfigurationId}. The following error occurred: ${parseResult.error}`);
        }

        const configuration = parseResult.data;
        this.configurations.set(formConfigurationId, configuration);

        return <FormConfiguration>configuration;
    }

    async getConfigurations(): Promise<Array<FormConfiguration>> {
        const response = await this.clientService.getAssignedFormConfigurationIds();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching the assigned configuration ids: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        const configurationPromises = response.result.map(formConfigurationId => this.getConfiguration(formConfigurationId));
        
        return await Promise.all(configurationPromises);
    }
}