import { IFormInstance, IReportHistory } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { IEthosClientService, IGetResult } from "@support/workbench";

export const IReportService = createService<IReportService>("area-report-service");

export interface IReportService {
    /** Gets the form instance (report) info from the ethos system. */
    getReportByIdentifier: (uniqueIdentifier: string) => Promise<IGetResult<IFormInstance>>;
    /** Gets the history of the report from the provided form instance id. */
    getReportHistoryById: (reportId: number) => Promise<IGetResult<Array<IReportHistory>>>;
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
}