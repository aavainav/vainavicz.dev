import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import { indexedDbDataSchema, IEthosClientService, IndexedDbData } from "@support/workbench";

import { EthosTabModel } from "../../models";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService extends ITabService<EthosTabModel> {
    /** Gets a collection of indexeddbdata for the specified report. */
    getIndexedDbData: (uniqueIdentifier: string, userId: number) => Promise<IGetIndexedDbDataResult>;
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
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService) {
    }

    async createModel(uniqueIdentifier: string): Promise<ICreateModelResult<EthosTabModel>> {
        const emptyModel = EthosTabModel.create();
        const response = await this.ethosClientService.getReportByIdentifier({ uniqueIdentifier: uniqueIdentifier });
        
        if (!response.success || !response.result) {
            return { 
                success: false, 
                model: emptyModel, 
                errors: [
                    {
                        title: "Error",
                        message: response.error ?? "There was an issue fetching the report status from ethos. Please try again later.",
                        errorLevel: ErrorLevel.error
                    }
                ] 
            };
        }

        const model = EthosTabModel.create({ 
            formId: response.result.id,
            uniqueIdentifier: response.result.uniqueIdentifier,
            formConfigurationId: response.result.formConfigurationId,
            formType: response.result.formType,
            version: response.result.version,
            isSupplement: response.result.isSupplement,
            inboxId: response.result.inboxId,
            inboxName: response.result.inboxName,
            wfInboxId: response.result.wfInboxId,
            serializedData: response.result.serializedData,
            authorUser: response.result.authorUser
        });

        return { success: true, model: model };
    }

    async getIndexedDbData(uniqueIdentifier: string, userId: number): Promise<IGetIndexedDbDataResult> {
        const response = await this.ethosClientService.getIndexedDbDataByUserId(userId);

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
}