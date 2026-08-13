import { IFormInstance, IReportHistory, ISearchReport } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { IEthosClientService, IGetResult, ISearchResult } from "@support/workbench";

export const IReportService = createService<IReportService>("area-report-service");

export interface IReportService {
    /** Gets the form instance (report) info from the ethos system. */
    getReportByIdentifier: (uniqueIdentifier: string) => Promise<IGetResult<IFormInstance>>;
    /** Gets the history of the report from the provided form instance id. */
    getReportHistoryById: (reportId: number) => Promise<IGetResult<Array<IReportHistory>>>;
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
export class ReportService implements IReportService {
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService) {
    }

    public async getReportByIdentifier(uniqueIdentifier: string): Promise<IGetResult<IFormInstance>> {
        return this.ethosClientService.getReportByIdentifier({ uniqueIdentifier: uniqueIdentifier });
    }

    public async getReportHistoryById(reportId: number): Promise<IGetResult<Array<IReportHistory>>> {
        return this.ethosClientService.getReportHistoryById(reportId);
    }

    public async searchReport(options: ISearchOptions): Promise<ISearchResult<Array<ISearchReport>>> {
        return this.ethosClientService.search(options);
    }
}