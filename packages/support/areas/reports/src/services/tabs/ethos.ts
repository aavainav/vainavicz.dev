import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import { citationSchema, indexedDbDataSchema, IEthosClientService, CitationSchema, IndexedDbData } from "@support/workbench";

import { EthosTabModel } from "../../models";
import { INavTabService } from "../nav-tab";
import { ICreateModelResult, ITabService } from "./tab";
import { Mutable } from "../../utils/mutable";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService extends ITabService<EthosTabModel> {
    /** Gets a collection of companion reports for the currently loaded in report. */
    getCompanions: () => Promise<IGetCompanionsResult>;
    /** Gets a collection of indexeddbdata for the specified report. */
    getIndexedDbData: (uniqueIdentifier: string, userId: number) => Promise<IGetIndexedDbDataResult>;
}

export interface IGetCompanionResult {
    readonly data?: string;
    readonly error?: string;
}

export interface IGetCompanionsResult {
    readonly success: boolean;
    readonly result?: Array<string>;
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
    private readonly _model: EthosTabModel;

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @INavTabService private readonly navTabService: INavTabService) {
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

    async getCompanions(): Promise<IGetCompanionsResult> {
        if (!this.model.serializedData) {
            throw new Error(`No serialized data could be found for model with uniqueIdentifier: ${this.model.uniqueIdentifier}`);
        }

        const parser = createParser<CitationSchema>(citationSchema);
        const parsed = parser.parse(this.model.serializedData);

        if (!parsed.success) {
            return { success: false, errors: [parsed.error.message] };
        }

        // Gets the collection of unique identifiers from the parsed results. This is how we'll get the data for reports related to the
        // report currently loaded into the nav tab.
        const uniqueIdentifiers = parsed.data.data.uniqueIdentifiers;

        const outcomes = await Promise.all(
            uniqueIdentifiers.map(async (uniqueIdentifier): Promise<IGetCompanionResult> => {
                const response = await this.clientService.getReportByIdentifier({ uniqueIdentifier });

                if (response.success && response.result?.serializedData) {
                    return { data: response.result.serializedData };
                }

                if (!response.success && response.error) {
                    return { error: response.error };
                }

                return { error: `There was an issue fetching the report serialized data for uniqueIdentifier ${uniqueIdentifier}.` };
            })
        );

        const companionData = outcomes.flatMap((outcome) => (outcome.data ? [outcome.data] : []));
        const errors = outcomes.flatMap((outcome) => (outcome.error ? [outcome.error] : []));

        return {
            success: companionData.length > 0,
            result: companionData.length > 0 ? companionData : undefined,
            errors: errors.length > 0 ? errors : undefined,
        };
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

    setModel(model: EthosTabModel) {
        (<Mutable<EthosTabModel>>this._model) = model;
    }
}