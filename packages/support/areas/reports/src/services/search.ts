import { ISearchReport } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { IEthosClientService, ISearchResult } from "@support/workbench";

export const ISearchService = createService<ISearchService>("area-report-search-service");

export interface ISearchService {
    /** Searches for a report based on the provided report identifier. */
    searchReport: (options: ISearchOptions) => Promise<ISearchResult<Array<ISearchReport>>>;
}

/** Defines the options for searching for a report. */
export interface ISearchOptions {
    readonly dateOfIncident?: string;
    readonly driverFirstName?: string;
    readonly driverLastName?: string; 
    readonly incidentCity?: string;
    readonly incidentCounty?: string;
    readonly incidentStreet?: string;
    readonly reportIdentifier?: string;
}

@Transient
export class SearchService implements ISearchService {
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService) {
    }

    public async searchReport(options: ISearchOptions): Promise<ISearchResult<Array<ISearchReport>>> {
        return this.ethosClientService.search(options);
    }
}