import { IEthosRemoteGatewayClient, IFormInstance, IReportHistory, ISearchReport, ResponseStatus } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { ICacheService } from "../cache";

export const IEthosClientService = createService<IEthosClientService>("workbench-ethos-client-service");

export interface IEthosClientService {
    /** Gets a report from the client unique identifier. */
    getReportByIdentifier: (options: IGetReportByIdentifierOptions) => Promise<IGetResult<IFormInstance>>;
    /** Gets the history of the report from the provided form instance id. */
    getReportHistory: (id: number) => Promise<IGetResult<Array<IReportHistory>>>;
    /** Search for a report using a report identifier, e.g. a ticket number, violation number, collision number etc. */
    search: (reportIdentifier: string) => Promise<ISearchResult<Array<ISearchReport>>>;
}

export interface IGetReportByIdentifierOptions {
    readonly id?: number | never;
    readonly uniqueIdentifier?: string | never;
}

export interface IGetResult<TResult> {
    readonly success: boolean;
    readonly result?: TResult;
    readonly error?: string; 
}

export interface ISearchResult<TResult> extends IGetResult<TResult> { }

@Transient
export class EthosClientService implements IEthosClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService,
        @IEthosRemoteGatewayClient private readonly clientService: IEthosRemoteGatewayClient) {
    }

    public async getReportByIdentifier(options: IGetReportByIdentifierOptions): Promise<IGetResult<IFormInstance>> {
        const { id, uniqueIdentifier } = options;

        const key = `${uniqueIdentifier}__form-instance-data`;
        const data = this.cacheService.tryGet<IFormInstance>(key);

        if (data) return { success: true, result: data };
        
        // TODO: figure out way to not have to pass in the base info for each request.
        const response = await this.clientService.getFormInstance({ 
            userId: 3,
            applicationId: 20,
            agencyori: "SC3999999",
            payload: {
                formId: id,
                formUniqueIdentifier: uniqueIdentifier,
                includeAttachments: false
            }
        });

        if (response.status === 2 && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors.join(" ") }
        }

        if (response.status === ResponseStatus.success && response.payload) {
            // TODO: handle attachments.
            const formInstance = response.payload.formInstance;
            // TODO: make the duration configurable.
            this.cacheService.set<IFormInstance>(key, formInstance, 60 * 1000);

            return { success: true, result: formInstance }
        }

        return { success: false, error: `Could not fetch report data for report id: ${id ? id : uniqueIdentifier}`}
    }

    public async getReportHistory(id: number): Promise<IGetResult<Array<IReportHistory>>> {
        const key = `${id}__report-history`;
        const data = this.cacheService.tryGet<Array<IReportHistory>>(key);

        if (data) return { success: true, result: data };

        // TODO: figure out way to not have to pass in the base info for each request.
        const response = await this.clientService.getReportHistory({ 
            userId: 3,
            applicationId: 20,
            agencyori: "SC3999999",
            payload: {
                formInstanceId: id,
                showErrors: false
            }
        });

        if (response.status === 2 && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors.join(" ") }
        }

        if (response.status === ResponseStatus.success && response.payload) {
            // TODO: make the duration configurable.
            const histories = response.payload.reportHistories;
            this.cacheService.set<Array<IReportHistory>>(key, histories, 60 * 1000);

            return { success: true, result: histories };
        }

        return { success: false, error: `Could not fetch the report history for report id: ${id}`}
    }

    public async search(reportIdentifier: string): Promise<ISearchResult<Array<ISearchReport>>> {
        const key = `${reportIdentifier}__search-data`;
        const data = this.cacheService.tryGet<Array<ISearchReport>>(key);

        if (data) return { success: true, result: data };

        const loginResponse = await this.clientService.tokenAuthenticate({ 
            providerId: "sudo-key",
            token: "",
            applicationId: 20
        });

        // An unauthorized response will come back as a string.
        if (typeof loginResponse === "string") {
            return { success: false, error: `Unable to authenticate with ethos: ${loginResponse}`}
        }

        // TODO: figure out way to not have to pass in the base info for each request.
        const response = await this.clientService.findAReportSearch(loginResponse.token, { 
            userId: 8,
            applicationId: 20,
            agencyori: "SC3999999",
            payload: {
                onlyShowLockedReports: false,
                reportIdentifier: reportIdentifier,
                searchMode: "strict"
            }
        });

        if (response.status === 2 && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors.join(" ") }
        }

        if (response.status === ResponseStatus.success && response.payload) {
            // TODO: make the duration configurable.
            const results = response.payload.data;
            this.cacheService.set<Array<ISearchReport>>(key, results, 60 * 1000);

            return { success: true, result: results };
        }

        return { success: false, error: `Failed to search for report identifier: ${reportIdentifier}`}
    }
}