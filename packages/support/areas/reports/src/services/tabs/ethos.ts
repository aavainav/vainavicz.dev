import React, { lazy } from "react";
import { IFormInstance } from "@api/ethos";
import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import { citationSchema, indexedDbDataSchema, IEthosClientService, CitationSchema, IndexedDbData } from "@support/workbench";

import { EthosTabModel } from "../../models";
import { INavTabService, ITabPanePair } from "../nav-tab";
import { ICreateModelResult, ITabService } from "./tab";
import { Mutable } from "../../utils/mutable";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService extends ITabService<EthosTabModel> {
    /** A collection of companions for the currently loaded in report. */
    readonly companions: Map<string, IFormInstance>;
    /** Gets the tabs for the companion navtab. */
    getCompanionTabs: () => Array<ITabPanePair>;
    /** Gets a collection of indexeddbdata for the specified report. */
    getIndexedDbData: (uniqueIdentifier: string, userId: number) => Promise<IGetIndexedDbDataResult>;
    /** Loads any companions found for the report loaded into the navtab. */
    loadCompanions: () => Promise<ILoadCompanionsResult>;
}

export interface ILoadCompanionResult {
    readonly error?: string;
}

export interface ILoadCompanionsResult {
    readonly success: boolean;
    readonly errors?: Array<string>;
}

export interface IGetIndexedDbDataResult {
    readonly success: boolean;
    readonly result?: Array<IIndexedDbDataResult>;
    readonly error?: string;
}

export interface IIndexedDbDataResult {
    readonly data: string;
}

@Singleton
export class EthosTabService implements IEthosTabService {
    // This is a cache of companions for the currently loaded in report.
    private readonly _companions: Map<string, IFormInstance> = new Map<string, IFormInstance>();
    private readonly _model: EthosTabModel;

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @INavTabService private readonly navTabService: INavTabService) {
    }

    get companions(): Map<string, IFormInstance> {
        return this._companions;
    }

    get model(): EthosTabModel {
        return this._model;
    }

    async createModel(): Promise<ICreateModelResult> {
        const report = this.navTabService.report;

        (<Mutable<EthosTabModel>>this._model) = EthosTabModel.create({ 
            formId: report.id,
            uniqueIdentifier: report.uniqueIdentifier,
            formConfigurationId: report.formConfigurationId,
            formType: report.formType,
            version: report.version,
            isSupplement: report.isSupplement,
            inboxId: report.inboxId,
            inboxName: report.inboxName,
            wfInboxId: report.wfInboxId,
            serializedData: report.serializedData,
            authorUser: report.authorUser
        });

        return { success: true };
    }

    getCompanionTabs(): Array<ITabPanePair> {
        let tabs: Array<ITabPanePair> = [];

        this.companions.forEach((companion, index) => {
            tabs.push(
                {
                    tab: { name: `${index}`, title: `${index}`, disabled: false },
                    pane: {
                        // The companion is bound via closure rather than passed through pane props, since each companion tab
                        // renders a distinct instance and pane props are constrained to the common success/errors shape.
                        content: lazy(() => import("../../components/tabs/ethos/companions/companion-pane").then(module => ({ default: () => React.createElement(module.CompanionPane, { companion }) }))),
                        props: { success: true }
                    }
                }
            );
        });

        return tabs;
    }

    async getIndexedDbData(uniqueIdentifier: string, userId: number): Promise<IGetIndexedDbDataResult> {
        const response = await this.clientService.getIndexedDbDataByUserId(userId);

        if (!response.success || !response.result || response.result.length === 0) {
            return { success: false, error: "No indexed db records." };
        }

        const parser = createParser<IndexedDbData>(indexedDbDataSchema);
        const collectedResults: Array<IIndexedDbDataResult> = [];

        for (const item of response.result) {
            const result = parser.parse(item.serializedData);

            if (!result.success) {
                return { success: false, error: result.error.message };
            }

            const foundForms = result.data.formPackageStore.filter((form) => form.uniqueIdentifier === uniqueIdentifier);

            for (const form of foundForms) {
                collectedResults.push({ data: form.serializedData });
            }
        }

        if (collectedResults.length === 0) {
            return { success: false, error: "Report not found in the user's indexed db data." };
        }

        return { success: true, result: collectedResults };
    }

    async loadCompanions(): Promise<ILoadCompanionsResult> {
        if (!this.model.serializedData) {
            throw new Error(`No serialized data could be found for model with uniqueIdentifier: ${this.model.uniqueIdentifier}`);
        }

        const parser = createParser<CitationSchema>(citationSchema);
        const parsed = parser.parse(this.model.serializedData);

        if (!parsed.success) {
            return { success: false, errors: [parsed.error.message] };
        }

        // Gets the collection of unique identifiers from the parsed results. We need to use this collection of unique identifiers to fetch the companion report data.
        const uniqueIdentifiers = parsed.data.data.uniqueIdentifiers;

        const outcomes = await Promise.all(
            uniqueIdentifiers.map(async (uniqueIdentifier): Promise<ILoadCompanionResult> => {
                if (this.model.uniqueIdentifier === uniqueIdentifier) {
                    return {};
                }

                const response = await this.clientService.getReportByIdentifier({ uniqueIdentifier });

                if (response.success && response.result) {
                    this.companions.set(uniqueIdentifier, response.result);
                }

                if (!response.success && response.error) {
                    return { error: response.error };
                }

                return { error: `There was an issue fetching the report serialized data for uniqueIdentifier ${uniqueIdentifier}.` };
            })
        );

        const errors = outcomes.flatMap((outcome) => (outcome.error ? [outcome.error] : []));

        return {
            success: errors.length > 0,
            errors: errors.length > 0 ? errors : undefined,
        };
    }

    setModel(model: EthosTabModel) {
        (<Mutable<EthosTabModel>>this._model) = model;
    }
}