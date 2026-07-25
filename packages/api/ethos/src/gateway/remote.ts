import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";

import { IGetAgenciesResponse } from "../models/agency";
import { IGetFormInstanceRequest, IGetFormInstanceResponse } from "../models/form-instance";
import { IGetReportHistoryRequest, IGetReportHistoryResponse } from "../models/report-history";
import { IEthosRequest } from "../models/request";
import { IEthosResponse } from "../models/response";
import { IFindAReportSearchRequest, IFindAReportSearchResponse } from "../models/search";
import { ILoginRequest, ILoginResponse } from "../models/login";
import { ITokenAuthenticateRequest, ITokenAuthenticateResponse } from "../models/authentication";

export const IEthosRemoteGatewayClient = createClient<IEthosRemoteGatewayClient>("ethos-remote-gateway-client");

export function remoteEthosClientFactory(options: IRequestClientOptions): ClientFactory<IEthosRemoteGatewayClient> {
    return () => new EthosRequestClient(options);
}

export interface IEthosRemoteGatewayClient {
    /** Find a report in the ethos system. */
    findAReportSearch: (token: string, request: IEthosRequest<IFindAReportSearchRequest>) => Promise<IEthosResponse<IFindAReportSearchResponse>>;
    /** Gets a list of agency name/ori pairs. */
    getAgencies: (request: IEthosRequest<any>) => Promise<IEthosResponse<IGetAgenciesResponse>>;
    /** Search for a report based on the provided query. */
    getFormInstance: (request: IEthosRequest<IGetFormInstanceRequest>) => Promise<IEthosResponse<IGetFormInstanceResponse>>;
    /** Get the specified report history. */
    getReportHistory: (request: IEthosRequest<IGetReportHistoryRequest>) => Promise<IEthosResponse<IGetReportHistoryResponse>>;
    /** Login to the ethos system. */
    login: (request: ILoginRequest) => Promise<ILoginResponse>;
    /** Authenticates with the ethos system. */
    tokenAuthenticate: (request: ITokenAuthenticateRequest) => Promise<ILoginResponse | string>;
}

@Singleton
export class EthosRequestClient extends RequestClient implements IEthosRemoteGatewayClient {
    async findAReportSearch(token: string, request: IEthosRequest<IFindAReportSearchRequest>): Promise<IEthosResponse<IFindAReportSearchResponse>> {
        return this.invokeRequest<IEthosResponse<IFindAReportSearchResponse>>({
            method: "POST",
            url: `${this.url}/Search/FindAReportSearch`,
            headers: { "Authorization": `Bearer ${token}` },
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getAgencies(request: IEthosRequest<any>): Promise<IEthosResponse<IGetAgenciesResponse>> {
        return this.invokeRequest<IEthosResponse<IGetAgenciesResponse>>({
            method: "POST",
            url: `${this.url}/Agency/GetAgencies`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getFormInstance(request: IEthosRequest<IGetFormInstanceRequest>): Promise<IEthosResponse<IGetFormInstanceResponse>> {
        return this.invokeRequest<IEthosResponse<IGetFormInstanceResponse>>({
            method: "POST",
            url: `${this.url}/FormInstance/GetFormInstance`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getReportHistory(request: IEthosRequest<IGetReportHistoryRequest>): Promise<IEthosResponse<IGetReportHistoryResponse>> {
        return this.invokeRequest<IEthosResponse<IGetReportHistoryResponse>>({
            method: "POST",
            url: `${this.url}/Audit/GetReportHistory`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async login(request: ILoginRequest): Promise<ILoginResponse> {
        return this.invokeRequest<ILoginResponse>({
            method: "POST",
            url: `${this.url}/Account/Login`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async tokenAuthenticate(request: ITokenAuthenticateRequest): Promise<ITokenAuthenticateResponse | string> {
        return this.invokeRequest<ILoginResponse>({
            method: "POST",
            url: `${this.url}/Account/TokenAuthenticate`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}