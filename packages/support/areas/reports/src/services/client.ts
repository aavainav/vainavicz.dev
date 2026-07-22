import { createService, Transient } from "@shrub/core";

export const IReportClientService = createService<IReportClientService>("area-report-client-service");

export interface IReportClientService {
    /** Gets a full report. A full report is a report that has collected data from multiple sources. */
    getFullReport: () => Promise<any>;
}

@Transient
export class ReportClientService implements IReportClientService {
    constructor() {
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
}