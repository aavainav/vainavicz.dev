import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";

import { IGetReportStatusResponse, IUpdateReportStatusRequest, IUpdateReportStatusResponse } from "../models/report-status";
import { IScuttiesRequest } from "../models/request";
import { IScuttiesResponse } from "../models/response";

export const IScuttiesRemoteGatewayClient = createClient<IScuttiesRemoteGatewayClient>("api-scutties-remote-gateway-client");

export function remoteScuttiesClientFactory(options: IRequestClientOptions): ClientFactory<IScuttiesRemoteGatewayClient> {
    return () => new ScuttiesRequestClient(options);
}

export interface IScuttiesRemoteGatewayClient {
    /** Gets the status of the report at SCUTTIES from the provided ethos unique identifier. */
    getReportStatus: (request: IScuttiesRequest<string>) => Promise<IScuttiesResponse<IGetReportStatusResponse>>;
    /** Updates the status of the report in the SCUTTIES system. */
    updateReportStatus: (request: IScuttiesRequest<IUpdateReportStatusRequest>) => Promise<IScuttiesResponse<IUpdateReportStatusResponse>>;
}

@Singleton
export class ScuttiesRequestClient extends RequestClient implements IScuttiesRemoteGatewayClient {
    async getReportStatus(request: IScuttiesRequest<string>): Promise<IScuttiesResponse<IGetReportStatusResponse>> {
        return this.invokeRequest<IScuttiesResponse<IGetReportStatusResponse>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/SouthCarolina/GetReportStatus`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async updateReportStatus(request: IScuttiesRequest<IUpdateReportStatusRequest>): Promise<IScuttiesResponse<IUpdateReportStatusResponse>> {
        return this.invokeRequest<IScuttiesResponse<IUpdateReportStatusResponse>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/SouthCarolina/UpdateReportStatus`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}