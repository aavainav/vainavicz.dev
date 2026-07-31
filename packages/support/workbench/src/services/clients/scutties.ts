import { IEthosResponse } from "@api/ethos";
import { createService, Transient } from "@shrub/core";

export const IScuttiesClientService = createService<IScuttiesClientService>("workbench-scutties-client-service");

/** SCUTTIES still uses soap for their endpoint so we need to use the ethos backend to make the calls for us. */
export interface IScuttiesClientService {
    /** Gets the report status at SCUTTIES. */
    getReportStatus(id: string): Promise<IEthosResponse<any>>;
    /** Update the report status at SCUTTIES with the passed in status. */
    updateReportStatus(id: string, status: any): Promise<IEthosResponse<any>>;
}

@Transient
export class ScuttiesClientService implements IScuttiesClientService {
    public async getReportStatus(id: string): Promise<IEthosResponse<any>> {
        throw new Error("Method not implemented.");
    }
    
    public async updateReportStatus(id: string, status: any): Promise<IEthosResponse<any>> {
        throw new Error("Method not implemented.");
    }
}