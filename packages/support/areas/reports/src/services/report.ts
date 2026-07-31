import { IFormInstance, ISearchReport } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { IEthosClientService, IGetResult, ISearchResult } from "@support/workbench";

export const IReportService = createService<IReportService>("area-report-service");

export interface IReportService {
    /** Gets a full report. A full report is a report that has collected data from multiple sources. */
    getFullReport: (formId?: string, uniqueIdentifier?: string) => Promise<IGetResult<IFormInstance>>;
    /** Searches for a report based on the provided report identifier. */
    searchReport: (reportIdentifier: string) => Promise<ISearchResult<Array<ISearchReport>>>;
}

@Transient
export class ReportService implements IReportService {
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService) {
    }

    public async getFullReport(formId?: string, uniqueIdentifier?: string): Promise<any> {
        if (!formId && !uniqueIdentifier) {
            throw new Error("A form id or unique identifier is required to fetch data.")
        }

        return this.ethosClientService.getReportByIdentifier({ id: parseInt(formId!), uniqueIdentifier: uniqueIdentifier });
    }

    public async searchReport(reportIdentifier: string): Promise<ISearchResult<Array<ISearchReport>>> {
        return this.ethosClientService.search(reportIdentifier);
    }
}