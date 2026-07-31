import { IGetReportStatusResponse, IScuttiesRemoteGatewayClient, ResponseStatus } from "@api/scutties";
import { createService, Transient } from "@shrub/core";

import { ISessionService } from "../session";

export const IScuttiesClientService = createService<IScuttiesClientService>("workbench-scutties-client-service");

/** SCUTTIES still uses soap for their endpoint so we need to use the ethos backend to make the calls for us. */
export interface IScuttiesClientService {
    /** Gets the report status at SCUTTIES. */
    getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>>;
    /** Update the report status at SCUTTIES with the passed in status. */
    updateReportStatus(uniqueIdentifier: string, status: any): Promise<IUpdateReportStatusResult<any>>;
}

// TODO: I previously named it IGetResult<TResult> but it was colliding with the ethos IGetResult<TResult>.
// Should I create a model for this result?
export interface IGetReportStatusResult<TResult> {
    readonly success: boolean;
    readonly result?: TResult;
    readonly error?: string; 
}

export interface IUpdateReportStatusResult<TResult> extends IGetReportStatusResult<TResult> { }

@Transient
export class ScuttiesClientService implements IScuttiesClientService {
    constructor(
        @IScuttiesRemoteGatewayClient private readonly clientService: IScuttiesRemoteGatewayClient,
        @ISessionService private readonly sessionService: ISessionService) {
    }

    public async getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getReportStatus(uniqueIdentifier);

        if (response.status === ResponseStatus.error) {
            return { success: false, error: "" };
        }

        return { success: true, result: response.payload };
    }
    
    public async updateReportStatus(uniqueIdentifier: string, status: any): Promise<IUpdateReportStatusResult<any>> {
        throw new Error("Method not implemented.");
    }
}