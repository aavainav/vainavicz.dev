import { ISearchReport } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { IEthosClientService, ISearchResult } from "@support/workbench";

export const IReportService = createService<IReportService>("area-report-service");

export interface IReportService {
    /** Gets a full report. A full report is a report that has collected data from multiple sources. */
    getFullReport: () => Promise<any>;
    /** Searches for a report based on the provided report identifier. */
    searchReport: (reportIdentifier: string) => Promise<ISearchResult<Array<ISearchReport>>>;
}

@Transient
export class ReportService implements IReportService {
    constructor(
        @IEthosClientService private readonly ethosClientService: IEthosClientService) {
    }

    public async getFullReport(): Promise<any> {
        /* const formInstance = response.payload.formInstance;
            const report: IReport = {
                id: formInstance.id.toString(),
                reportId: formInstance.id,
                uniqueIdentifier: formInstance.uniqueIdentifier,
                configurationId: formInstance.formConfigurationId,
                type: formInstance.formType,
                agencyOri: formInstance.agencyOri,
                version: formInstance.version,
                status: formInstance.status,
                authorId: formInstance.authorUser.id,
                isSupplement: formInstance.isSupplement,
                parentInstanceId: undefined,
                additionalInfo: formInstance.additionalInfo,
                serverMetadata: formInstance.serverMetadata,
                data: undefined,
                created: formInstance.created,
                createdBy: formInstance.createdByUser,
                lastUpdated: formInstance.lastUpdated,
                lastUpdatedBy: formInstance.lastUpdatedByUser,
                historyEntries: []
            }; */
    }

    public async searchReport(reportIdentifier: string): Promise<ISearchResult<Array<ISearchReport>>> {
        return this.ethosClientService.search(reportIdentifier);
    }
}