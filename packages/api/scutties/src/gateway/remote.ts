import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";
import { IScuttiesResponse } from "../models/response";
import { IGetReportStatusResponse } from "../models/report-status";

export const IScuttiesRemoteGatewayClient = createClient<IScuttiesRemoteGatewayClient>("api-scutties-remote-gateway-client");

export function remoteScuttiesClientFactory(options: IRequestClientOptions): ClientFactory<IScuttiesRemoteGatewayClient> {
    return () => new ScuttiesRequestClient(options);
}

export interface IScuttiesRemoteGatewayClient {
    /** Gets the status of the report at SCUTTIES from the provided ethos unique identifier. */
    getReportStatus: (uniqueIdentifier: string) => Promise<IScuttiesResponse<IGetReportStatusResponse>>; 
}

@Singleton
export class ScuttiesRequestClient extends RequestClient implements IScuttiesRemoteGatewayClient {
    async getReportStatus(uniqueIdentifier: string): Promise<IScuttiesResponse<IGetReportStatusResponse>> {
        return this.invokeRequest<IScuttiesResponse<IGetReportStatusResponse>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/SouthCarolina/GetReportStatus`,
            data: uniqueIdentifier,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}