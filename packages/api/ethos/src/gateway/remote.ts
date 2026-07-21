import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";

import { IGetFormInstanceRequest, IGetFormInstanceResponse } from "../models/form-instance";
import { IGetReportHistoryRequest, IGetReportHistoryResponse } from "../models/report-history";
import { IEthosRequest } from "../models/request";
import { IEthosResponse } from "../models/response";
import { IFindAReportSearchRequest, IFindAReportSearchResponse } from "../models/search";

export const IEthosRemoteGatewayClient = createClient<IEthosRemoteGatewayClient>("ethos-remote-gateway-client");

export function remoteEthosClientFactory(options: IRequestClientOptions): ClientFactory<IEthosRemoteGatewayClient> {
    return () => new EthosRequestClient(options);
}

export interface IEthosRemoteGatewayClient {
    findAReportSearch: (request: IEthosRequest<IFindAReportSearchRequest>) => Promise<IEthosResponse<IFindAReportSearchResponse>>;
    /** Search for a report based on the provided query. */
    getFormInstance: (request: IEthosRequest<IGetFormInstanceRequest>) => Promise<IEthosResponse<IGetFormInstanceResponse>>;
    getReportHistory: (request: IEthosRequest<IGetReportHistoryRequest>) => Promise<IEthosResponse<IGetReportHistoryResponse>>;
}

@Singleton
export class EthosRequestClient extends RequestClient implements IEthosRemoteGatewayClient {
    async findAReportSearch(request: IEthosRequest<IFindAReportSearchRequest>): Promise<IEthosResponse<IFindAReportSearchResponse>> {
        return this.invokeRequest<IEthosResponse<IFindAReportSearchResponse>>({
            method: "POST",
            url: `${this.url}/Search/FindAReportSearch`,
            data: { request },
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getFormInstance(request: IEthosRequest<IGetFormInstanceRequest>): Promise<IEthosResponse<IGetFormInstanceResponse>> {
        return this.invokeRequest<IEthosResponse<IGetFormInstanceResponse>>({
            method: "POST",
            url: `${this.url}/FormInstance/GetFormInstance`,
            data: { request },
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getReportHistory(request: IEthosRequest<IGetReportHistoryRequest>): Promise<IEthosResponse<IGetReportHistoryResponse>> {
        return this.invokeRequest<IEthosResponse<IGetReportHistoryResponse>>({
            method: "POST",
            url: `${this.url}/Audit/GetReportHistory`,
            data: { request },
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}