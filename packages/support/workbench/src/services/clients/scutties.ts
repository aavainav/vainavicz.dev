import { IGetReportStatusResponse, IScuttiesRemoteGatewayClient, ReportStatus, ResponseStatus } from "@api/scutties";
import { createService, Transient } from "@shrub/core";

import { ISessionService } from "../session";
import { ICacheService } from "../cache";

export const IScuttiesClientService = createService<IScuttiesClientService>("workbench-scutties-client-service");

/** SCUTTIES still uses soap for their endpoint so we need to use the ethos backend to make the calls for us. */
export interface IScuttiesClientService {
    /** Gets the report status at SCUTTIES. */
    getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>>;
    /** Update the report status at SCUTTIES with the passed in status. */
    updateReportStatus(uniqueIdentifier: string, status: any): Promise<IUpdateReportStatusResult>;
}

// TODO: I previously named it IGetResult<TResult> but it was colliding with the ethos IGetResult<TResult>.
// Should I create a model for this result?
export interface IGetReportStatusResult<TResult> {
    readonly success: boolean;
    readonly result?: TResult;
    readonly error?: string; 
}

export interface IUpdateReportStatusResult { 
    readonly success: boolean;
    readonly errors?: Array<string>;
}

@Transient
export class ScuttiesClientService implements IScuttiesClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService,
        @IScuttiesRemoteGatewayClient private readonly clientService: IScuttiesRemoteGatewayClient,
        @ISessionService private readonly sessionService: ISessionService) {
    }

    public async getReportStatus(uniqueIdentifier: string): Promise<IGetReportStatusResult<IGetReportStatusResponse>> {
        const key = `${uniqueIdentifier}__scutties-report-status`;
        const data = this.cacheService.tryGet<ReportStatus>(key);

        if (data) return { success: true, result: { reportStatus: data, error: "" }};

        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getReportStatus({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyori: userSession.agencyOri,
            payload: uniqueIdentifier
        });

        if (response.status === ResponseStatus.error) {
            // For the SC api calls, the errors come from inside the payload, and not the base response model.
            return { success: false, error: response.payload?.error };
        }
        
        if (response.payload) this.cacheService.set<ReportStatus>(key, response.payload?.reportStatus );
        return { success: true, result: response.payload };
    }
    
    public async updateReportStatus(uniqueIdentifier: string, reportStatus: ReportStatus): Promise<IUpdateReportStatusResult> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.updateReportStatus({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyori: userSession.agencyOri,
            payload: {
                uniqueIdentifier: uniqueIdentifier,
                reportStatus: reportStatus
            }
        });

        if (response.payload && !response.payload.result) {
            return {
                success: response.payload.result,
                errors: response.payload.messages.length > 0 ? response.payload.messages : ["There was an issue updating the report at SCUTTIES. Please try again later."]
            };
        }

        return { success: response.payload ? response.payload.result : false };
    }
}