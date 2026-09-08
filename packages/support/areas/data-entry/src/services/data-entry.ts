import { IFormConfiguration } from "@api/ethos";
import { IFormCatalogItem, IFormCatalogService } from "@forms/catalog";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, ISessionService } from "@support/workbench";

import { IDataEntryForm } from "../models";

export const IDataEntryService = createService<IDataEntryService>("area-data-entry-service");

/**
 * The names ethos knows a form configuration by, mapped to the name the form catalog knows the same form by. A
 * configuration is matched against the catalog on its own title and name first, so an entry is only needed for a
 * form the two disagree about the name of.
 */
const catalogAliases: ReadonlyMap<string, string> = new Map<string, string>([
    ["coplogicpubliccontactorwarningsc", "scform432publiccontactwarning"]
]);

/** A form configuration paired with the id it was fetched by, which the ethos response itself does not carry. */
interface IAssignedConfiguration {
    readonly configuration: IFormConfiguration;
    readonly formConfigurationId: number;
}

export interface IDataEntryService {
    /** Gets the form assigned to the agency the user is logged into for the provided form configuration id. */
    getForm: (formConfigurationId: number) => Promise<IDataEntryForm>;
    /** Gets the collection of forms assigned to the agency the user is logged into. */
    getForms: () => Promise<Array<IDataEntryForm>>;
}

@Singleton
export class DataEntryService implements IDataEntryService {
    private readonly forms: Map<number, IDataEntryForm> = new Map<number, IDataEntryForm>();

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @IFormCatalogService private readonly formCatalogService: IFormCatalogService,
        @ISessionService private readonly sessionService: ISessionService) {

            // the forms are scoped to the agency the session was created for, so they cannot outlive that session
            this.sessionService.onSessionChanged(() => {
                if (!this.sessionService.currentSession) {
                    this.forms.clear();
                }
            });

    }

    async getForm(formConfigurationId: number): Promise<IDataEntryForm> {
        const cachedForm = this.forms.get(formConfigurationId);
        if (cachedForm) {
            return cachedForm;
        }

        // the assigned forms are resolved as a set rather than one at a time, since whether a configuration belongs
        // to this agency at all is only known from the assignment list
        const forms = await this.getForms();
        const form = forms.find(assignedForm => assignedForm.formConfigurationId === formConfigurationId);

        if (!form) {
            throw new Error(`No form assigned to this agency was found for form configuration id: ${formConfigurationId}.`);
        }

        return form;
    }

    async getForms(): Promise<Array<IDataEntryForm>> {
        if (this.forms.size > 0) {
            return [...this.forms.values()];
        }

        const userSession = this.sessionService.currentSession;
        if (!userSession) {
            throw new Error("A user session is required in order to resolve the forms assigned to an agency.");
        }

        const response = await this.clientService.getAssignedFormConfigurationIds();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching the assigned configuration ids: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        const [catalogItems, configurations] = await Promise.all([
            this.getCatalogItemsByName(),
            Promise.all(response.result.map(formConfigurationId => this.getConfiguration(formConfigurationId)))
        ]);

        for (const { configuration, formConfigurationId } of configurations) {
            // the api is asked for the assigned ids without narrowing them by role agency, so the agency scoping is
            // applied here rather than being assumed of the response
            if (!this.isAssignedToAgency(configuration, userSession.agencyOri)) {
                continue;
            }

            this.forms.set(formConfigurationId, {
                catalogItem: this.resolveCatalogItem(configuration, catalogItems),
                formConfigurationId,
                title: configuration.title,
                version: `${configuration.majorVersion}.${configuration.minorVersion}`
            });
        }

        return [...this.forms.values()];
    }

    /** Gets the latest version of every catalog form, keyed by its normalized name so a configuration can be matched against it. */
    private async getCatalogItemsByName(): Promise<ReadonlyMap<string, IFormCatalogItem>> {
        const catalogItems = await this.formCatalogService.getLatestVersions();
        const itemsByName = new Map<string, IFormCatalogItem>();

        for (const catalogItem of catalogItems.values()) {
            itemsByName.set(this.normalizeName(catalogItem.name), catalogItem);
        }

        return itemsByName;
    }

    private async getConfiguration(formConfigurationId: number): Promise<IAssignedConfiguration> {
        const response = await this.clientService.getFormConfigurationById(formConfigurationId);

        if (!response.success) {
            throw new Error(`There was an error fetching form configuration id: ${formConfigurationId}. The following error was returned: ${response.error}`);
        }

        if (!response.result) {
            throw new Error(`Form configuration id: ${formConfigurationId} returned successfully but contained no result data.`);
        }

        return { configuration: response.result, formConfigurationId };
    }

    /** Gets whether the configuration belongs to the provided agency. A configuration assigned to no role agency is published to every agency. */
    private isAssignedToAgency(configuration: IFormConfiguration, agencyOri: string): boolean {
        return configuration.roleAgencies.length === 0
            || configuration.agencyOri === agencyOri
            || configuration.roleAgencies.includes(agencyOri);
    }

    /** Reduces a form name to the part the catalog and ethos can be compared on, since neither spells a name the way the other does. */
    private normalizeName(name: string): string {
        return name.toLowerCase().replace(/[^a-z0-9]/g, "");
    }

    /** Gets the catalog form the configuration names, or undefined when the catalog holds no form for it. */
    private resolveCatalogItem(configuration: IFormConfiguration, catalogItems: ReadonlyMap<string, IFormCatalogItem>): IFormCatalogItem | undefined {
        // ethos and the catalog are separate registries that do not have to agree on what a form is called, so both
        // names the configuration carries are tried before falling back to the aliases
        for (const candidate of [configuration.title, configuration.name]) {
            if (!candidate) {
                continue;
            }

            const normalizedName = this.normalizeName(candidate);
            const catalogItem = catalogItems.get(normalizedName);

            if (catalogItem) {
                return catalogItem;
            }

            const alias = catalogAliases.get(normalizedName);

            if (alias) {
                const aliasedCatalogItem = catalogItems.get(this.normalizeName(alias));

                if (aliasedCatalogItem) {
                    return aliasedCatalogItem;
                }
            }
        }

        return undefined;
    }
}
