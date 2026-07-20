import { IEthosResponse } from "@api/ethos";
import { createService, Transient } from "@shrub/core";

export const IScionClientService = createService<IScionClientService>("area-report-scion-client-service");

export interface IScionClientService {
    /** Gets the report status at SCUTTIES. */
    getReportStatus(id: string): Promise<IEthosResponse<IGetReportStatusResponse>>;
    /** Update the report status at SCUTTIES with the passed in status. */
    updateReportStatus(id: string, status: ScionStatus): Promise<IEthosResponse<IUpdateReportStatusResponse>>;
}

@Transient
export class ScionClientService implements IScionClientService {
    public async getReportStatus(id: string): Promise<IEthosResponse<IGetReportStatusResponse>> {
        throw new Error("Method not implemented.");
    }
    
    public async updateReportStatus(id: string, status: ScionStatus): Promise<IEthosResponse<IUpdateReportStatusResponse>> {
        throw new Error("Method not implemented.");
    }
}