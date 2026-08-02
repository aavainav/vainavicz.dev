import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";

import { IExecuteRequest, IExecuteResponse } from "../models/execute";
import { ISearchRequest, ISearchResponse } from "../models/search";

export const IScionRemoteGatewayClient = createClient<IScionRemoteGatewayClient>("api-scion-remote-gateway-client");

export function remoteScionClientFactory(options: IRequestClientOptions): ClientFactory<IScionRemoteGatewayClient> {
    return () => new ScionRequestClient(options);
}

export interface IScionRemoteGatewayClient {
    /** Extract the report with the provided master report number. */
    extract: (request: IExecuteRequest) => Promise<IExecuteResponse>; 
    /** Search for a report based on the provided date range. */
    search: (request: ISearchRequest) => Promise<ISearchResponse>;
}

@Singleton
export class ScionRequestClient extends RequestClient implements IScionRemoteGatewayClient {
    async extract(request: IExecuteRequest): Promise<IExecuteResponse> {
        return this.invokeRequest<IExecuteResponse>({
            requireAuthentication: false,
            method: "POST",
            url: `${this.url}/Ticket/Extract`,
            data: { request },
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async search(request: ISearchRequest): Promise<ISearchResponse> {
        return this.invokeRequest<ISearchResponse>({
            requireAuthentication: false,
            method: "POST",
            url: `${this.url}/Ticket/Search`,
            data: { request },
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}