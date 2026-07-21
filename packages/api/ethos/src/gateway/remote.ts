import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";

import { IEthosResponse } from "../models/response";
import { ISearchResult } from "../models/search";

export const IEthosRemoteGatewayClient = createClient<IEthosRemoteGatewayClient>("ethos-remote-gateway-client");

export function remoteEthosClientFactory(options: IRequestClientOptions): ClientFactory<IEthosRemoteGatewayClient> {
    return () => new EthosRequestClient(options);
}

export interface IEthosRemoteGatewayClient {
    /** Search for a report based on the provided query. */
    getFormInstance(query: string): Promise<IEthosResponse<ISearchResult>>;
}

@Singleton
export class EthosRequestClient extends RequestClient implements IEthosRemoteGatewayClient {
    async getFormInstance(query: string): Promise<IEthosResponse<ISearchResult>> {
        return this.invokeRequest<IEthosResponse<ISearchResult>>({
            method: "GET",
            url: `${this.url}/forminstance/id`,
            data: { query },
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}