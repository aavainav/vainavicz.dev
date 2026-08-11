import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import { indexedDbDataSchema, IEthosClientService, IndexedDbData } from "@support/workbench";

import { EthosTabModel } from "../../models";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";
import { success } from "zod";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService extends ITabService<EthosTabModel> {
    /** Gets a collection of indexeddbdata for the specified report. */
    getIndexedDbData: (uniqueIdentifier: string, userId: number) => Promise<IGetIndexedDbDataResult>;
}

export interface IGetIndexedDbDataResult {
    readonly success: boolean;
    readonly result?: Array<any>;
    readonly error?: string;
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

        // If there are any indexed db data results, search through them to see if the report has any records in it.
        // TODO: Handle parsing errors
        let indexedDbDataEntries: Array<IndexedDbData> = [];
        if (response.success && response.result && response.result.length > 0) {
            const parser = createParser<IndexedDbData>(indexedDbDataSchema);

            response.result.forEach((data) => {
                const result = parser.parse(data.serializedData);

                if (!result.success) {
                    return { success: false, error: result.error };
                }

                return indexedDbDataEntries.push(result.data);
            });
        }
    }
}