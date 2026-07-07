import { createService, Transient } from "@shrub/core";

export const IReportClientService = createService<IReportClientService>("support-report-client-service");

export interface IReportClientService {
    getReportByIdentifier(id: string): string;
}

@Transient
export class ReportClientService implements IReportClientService {
    getReportByIdentifier(id: string): string {
        throw new Error("Method not implemented.");
    }
}