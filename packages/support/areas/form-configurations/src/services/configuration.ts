import { lazy } from "react";

import { IFormConfiguration as IGetFormConfigurationResponse } from "@api/ethos";
import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, ISessionService } from "@support/workbench";

import { ErrorLevel, ICPane, ICPaneContentProps, ICTab } from "@common/ui/dist/components/nav-tab";

import { IFormConfiguration } from "../models/configuration";
import { formConfigurationSchema, FormConfigurationType } from "../schemas";

export const IFormConfigurationService = createService<IFormConfigurationService>("area-form-configuration-service");

/** The pane props for the model/validation tabs, extended with the raw form configuration to render. */
export interface IFormConfigurationPaneProps extends ICPaneContentProps<unknown> {
    /** The raw form configuration data (formio json) to display in the tab pane. */
    readonly config: Record<string, unknown>;
    /** The title of the form configuration being displayed. */
    readonly title: string;
}

export interface IFormConfigurationService {
    /** Gets the specified configuration from the provided id. */
    getConfiguration: <TConfig>(formConfigurationId: number) => Promise<IFormConfiguration<TConfig>>;
    /** Gets the full collection of form configurations. */
    getConfigurations: <TConfig>() => Promise<Array<IFormConfiguration<TConfig>>>;
    /** Gets the collection of tab/panes for the configuration navtab. */
    getConfigurationTabs: (configuration: IFormConfiguration<FormConfigurationType>) => Array<{ tab: ICTab; pane: ICPane<IFormConfigurationPaneProps> }>;
}

@Singleton
export class FormConfigurationService implements IFormConfigurationService {
    private readonly configurations: Map<number, IFormConfiguration<any>> = new Map<number, IFormConfiguration<any>>();
    private readonly parser = createParser<FormConfigurationType>(formConfigurationSchema);

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @ISessionService private readonly sessionService: ISessionService) {

            this.sessionService.onSessionChanged(() => {
                if (!this.sessionService.currentSession) {
                    this.configurations.clear();
                }
            });

    }

    async getConfiguration<TConfig>(formConfigurationId: number): Promise<IFormConfiguration<TConfig>> {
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

        const configuration = this.toFormConfiguration<FormConfigurationType>(formConfigurationId, response.result);
        this.configurations.set(formConfigurationId, configuration);

        return <IFormConfiguration<TConfig>>configuration;
    }

    async getConfigurations<TConfig>(): Promise<Array<IFormConfiguration<TConfig>>> {
        if (this.configurations.size > 0) {
            return [...this.configurations.values()];
        }

        const response = await this.clientService.getAssignedFormConfigurationIds();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching the assigned configuration ids: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        const configurationPromises = response.result.map(formConfigurationId => this.getConfiguration<TConfig>(formConfigurationId));
        
        return await Promise.all(configurationPromises);
    }

    getConfigurationTabs(configuration: IFormConfiguration<FormConfigurationType>): Array<{ tab: ICTab; pane: ICPane<IFormConfigurationPaneProps> }> {
        const config = configuration.config as Record<string, unknown>;

        const paneProps: IFormConfigurationPaneProps = Array.isArray(config?.components)
            ? { success: true, config, title: configuration.title }
            : {
                success: false,
                config,
                title: configuration.title,
                errors: [{
                    title: "Configuration",
                    message: "This configuration does not contain a formio component tree.",
                    errorLevel: ErrorLevel.warning
                }]
            };

        return [
            {
                tab: { name: "model", title: "Model", disabled: false },
                pane: {
                    content: lazy(() => import("../components/configuration/tabs").then(module => ({ default: module.FormConfigurationModelTab }))),
                    props: paneProps
                }
            },
            {
                tab: { name: "validation", title: "Validation", disabled: false },
                pane: {
                    content: lazy(() => import("../components/configuration/tabs").then(module => ({ default: module.FormConfigurationValidationTab }))),
                    props: paneProps
                }
            }
        ]
    }

    private toFormConfiguration<TConfig>(formConfigurationId: number, response: IGetFormConfigurationResponse): IFormConfiguration<TConfig> {
        if (response.configurationFiles.length === 0) {
            throw new Error(`No form configuration file was found for form configuration id: ${formConfigurationId}`);
        }

        // I don't think configuration files ever has more than one item?
        const parseResult = this.parser.parse(response.configurationFiles[0].data);
        if (!parseResult.success) {
            throw new Error(`Failed to parse the configuration for id: ${formConfigurationId}. The following error occurred: ${parseResult.error}`);
        }

        return {
            id: formConfigurationId,
            agencyOri: response.agencyOri,
            config: <TConfig>parseResult.data,
            description: response.description,
            disabled: response.disabled,
            isPublished: response.isPublished,
            majorVersion: response.majorVersion,
            minorVersion: response.minorVersion,
            roleAgencies: response.roleAgencies,
            roleIds: response.roleIds,
            roleNames: response.roleNames,
            title: response.title
        };
    }
}