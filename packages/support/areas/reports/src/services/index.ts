import { createService, Singleton } from "@shrub/core";

export const IReportService = createService<IReportService>("area-report-service");

export interface IReportService {

}

@Singleton
export class ReportService implements IReportService {
}