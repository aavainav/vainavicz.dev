import { createClient, IRequestClientOptions, ClientFactory, RequestClient } from "@api/core";
import { Singleton } from "@shrub/core";

import { 
    IAddAgencyRequest, 
    IAddAgencyResponse, 
    IGetAgencyListResponse, 
    IGetAgenciesResponse, 
    IGetUserAgenciesRequest, 
    IGetUserAgenciesResponse 
} from "../models/agency";
import { ITokenAuthenticateRequest, ITokenAuthenticateResponse } from "../models/authentication";
import { IGetCodeListsResponsePayload, IGetCodeListValuesByIdRequest, IGetCodeListValuesByIdResponse } from "../models/code-list";
import { 
    IGetAssignedFormConfigurationsUpdateQueryParameters, 
    IGetAssignedFormConfigurationsUpdateResponsePayload, 
    IGetFormConfigurationResponsePayload
} from "../models/form-configuration";
import { IGetFormInstanceRequestPayload, IGetFormInstanceResponsePayload, IRebuildReportSearchIndexQueryParameters } from "../models/form-instance";
import { IGetIndexedDbDataRequest, IGetIndexedDbDataResponse } from "../models/indexed-db-data";
import { ILoginRequest, ILoginResponse } from "../models/login";
import { ILogoutRequest } from "../models/logout";
import { IGetReportHistoryRequestPayload, IReportHistory } from "../models/report-history";
import { IEthosRequest, IEthosFlatRequest } from "../models/request";
import { IEthosResponse } from "../models/response";
import { IFindAReportSearchRequestPayload, IFindAReportSearchResponsePayload } from "../models/search";
import { IGetTicketNumberListRequestPayload, IGetTicketNumberListResponsePayload } from "../models/ticket-number";
import { IGetUsersRequest, IGetUsersResponse, IGetUserViewRequest, IGetUserViewResponse, ISaveUserRequest, ISaveUserResponse } from "../models/user";

export const IEthosRemoteGatewayClient = createClient<IEthosRemoteGatewayClient>("ethos-remote-gateway-client");

export function remoteEthosClientFactory(options: IRequestClientOptions): ClientFactory<IEthosRemoteGatewayClient> {
    return () => new EthosRequestClient(options);
}

export interface IEthosRemoteGatewayClient {
    /** Add an agency to ethos. */
    addAgency: (request: IAddAgencyRequest) => Promise<IAddAgencyResponse>;
    /** Find a report in the ethos system. */
    findAReportSearch: (request: IEthosRequest<IFindAReportSearchRequestPayload>) => Promise<IEthosResponse<IFindAReportSearchResponsePayload>>;
    /** Gets a list of agency name/ori pairs. */
    getAgencies: (request: IEthosFlatRequest) => Promise<IGetAgenciesResponse>;
    /** Gets a list of agencies. */
    getAgencyList: (request: IEthosFlatRequest) => Promise<IGetAgencyListResponse>;
    /** Gets the assigned form configurations for the user and the agency they are logged into. */
    getAssignedConfigurationsUpdate: (query: IGetAssignedFormConfigurationsUpdateQueryParameters) => Promise<IEthosResponse<IGetAssignedFormConfigurationsUpdateResponsePayload>>;
    /** Gets a collection of code lists. */
    getCodeLists: () => Promise<IEthosResponse<IGetCodeListsResponsePayload>>;
    /** Gets the code list value from the provided code list id. */
    getCodeListValuesById: (request: IGetCodeListValuesByIdRequest) => Promise<IGetCodeListValuesByIdResponse>;
    /** Gets the specified form configuration by the provided configuration id. */
    getFormConfiguration: (request: IEthosRequest<number>) => Promise<IEthosResponse<IGetFormConfigurationResponsePayload>>;
    /** Search for a report based on the provided query. */
    getFormInstance: (request: IEthosRequest<IGetFormInstanceRequestPayload>) => Promise<IEthosResponse<IGetFormInstanceResponsePayload>>;
    /** Gets the indexed db data for the specified user. */
    getIndexedDbData: (request: IGetIndexedDbDataRequest) => Promise<IGetIndexedDbDataResponse>;
    /** Gets the specified report history. */
    getReportHistory: (request: IEthosRequest<IGetReportHistoryRequestPayload>) => Promise<IEthosResponse<Array<IReportHistory>>>;
    /** Gets a collection of ticket numbers. */
    getTicketNumberList: (request: IEthosRequest<IGetTicketNumberListRequestPayload>) => Promise<IEthosResponse<IGetTicketNumberListResponsePayload>>;
    /** Gets a collection of users. */
    getUsers: (request: IGetUsersRequest) => Promise<IGetUsersResponse>;
    /** Gets a list of agencies based on the users linked agency oris. */
    getUserAgencies: (request: IGetUserAgenciesRequest) => Promise<IGetUserAgenciesResponse>;
    /** Gets the user view details. */
    getUserView: (request: IGetUserViewRequest) => Promise<IGetUserViewResponse>;
    /** Login to the ethos system. */
    login: (request: ILoginRequest) => Promise<ILoginResponse>;
    /** Notify the ethos system of a logout. */
    logOutWithDetails: (request: ILogoutRequest) => Promise<void>;
    /** A utility api for re-indexing a report in the ethos system. */
    rebuildReportSearchIndex(query: IRebuildReportSearchIndexQueryParameters): Promise<boolean>;
    /** Saves the user details, whether it is a new user, or editing a current user. */
    saveUser: (request: ISaveUserRequest) => Promise<ISaveUserResponse>;
    /** Authenticates with the ethos system. */
    tokenAuthenticate: (request: ITokenAuthenticateRequest) => Promise<ILoginResponse | string>;
}

@Singleton
export class EthosRequestClient extends RequestClient implements IEthosRemoteGatewayClient {
    async addAgency(request: IAddAgencyRequest): Promise<IAddAgencyResponse> {
        return this.invokeRequest<IAddAgencyResponse>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/Agency/AddAgency`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async findAReportSearch(request: IEthosRequest<IFindAReportSearchRequestPayload>): Promise<IEthosResponse<IFindAReportSearchResponsePayload>> {
        return this.invokeRequest<IEthosResponse<IFindAReportSearchResponsePayload>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/Search/FindAReportSearch`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500],
        },
        response => response.data);
    }

    async getAgencies(request: IEthosFlatRequest): Promise<IGetAgenciesResponse> {
        return this.invokeRequest<IGetAgenciesResponse>({
            requireAuthentication: false,
            method: "POST",
            url: `${this.url}/Agency/GetAgencies`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getAgencyList(request: IEthosFlatRequest): Promise<IGetAgencyListResponse> {
        return this.invokeRequest<IGetAgencyListResponse>({
            requireAuthentication: true,
            method: "POST",
            // It is called GetAgencyList in ethos. I prefer GetAgenciesList.
            url: `${this.url}/Agency/GetAgencyList`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getAssignedConfigurationsUpdate(query: IGetAssignedFormConfigurationsUpdateQueryParameters): Promise<IEthosResponse<IGetAssignedFormConfigurationsUpdateResponsePayload>> {
        const params = new URLSearchParams({
            userId: String(query.userId),
            agencyOri: String(query.agencyOri),
            filterRoleAgency: String(query.filterRoleAgency),
        });
        
        return this.invokeRequest<IEthosResponse<IGetAssignedFormConfigurationsUpdateResponsePayload>>({
            requireAuthentication: true,
            method: "GET",
            url: `${this.url}/FormConfiguration/GetAssignedConfigurationsUpdate?${params.toString()}`,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getCodeLists(): Promise<IEthosResponse<IGetCodeListsResponsePayload>> {
        return this.invokeRequest<IEthosResponse<IGetCodeListsResponsePayload>>({
            requireAuthentication: true,
            method: "GET",
            url: `${this.url}/CodeList`,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getCodeListValuesById(request: IGetCodeListValuesByIdRequest): Promise<IGetCodeListValuesByIdResponse> {
        return this.invokeRequest<IGetCodeListValuesByIdResponse>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/CodeList`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getFormConfiguration(request: IEthosRequest<number>): Promise<IEthosResponse<IGetFormConfigurationResponsePayload>> {
        return this.invokeRequest<IEthosResponse<IGetFormConfigurationResponsePayload>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/FormConfiguration/GetFormConfiguration`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getFormInstance(request: IEthosRequest<IGetFormInstanceRequestPayload>): Promise<IEthosResponse<IGetFormInstanceResponsePayload>> {
        return this.invokeRequest<IEthosResponse<IGetFormInstanceResponsePayload>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/FormInstance/GetFormInstance`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getIndexedDbData(request: IGetIndexedDbDataRequest): Promise<IGetIndexedDbDataResponse> {
        return this.invokeRequest<IGetIndexedDbDataResponse>({
            requireAuthentication: true,
            timeout: 40000,
            method: "POST",
            url: `${this.url}/User/GetIndexedDbDataByUserId`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getReportHistory(request: IEthosRequest<IGetReportHistoryRequestPayload>): Promise<IEthosResponse<Array<IReportHistory>>> {
        return this.invokeRequest<IEthosResponse<Array<IReportHistory>>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/Audit/GetReportHistory`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getTicketNumberList(request: IEthosRequest<IGetTicketNumberListRequestPayload>): Promise<IEthosResponse<IGetTicketNumberListResponsePayload>> {
        return this.invokeRequest<IEthosResponse<IGetTicketNumberListResponsePayload>>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/TicketNumber/GetTicketNumberList`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getUsers(request: IGetUsersRequest): Promise<IGetUsersResponse> {
        return this.invokeRequest<IGetUsersResponse>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/User/GetUsers`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getUserAgencies(request: IGetUserAgenciesRequest): Promise<IGetUserAgenciesResponse> {
        return this.invokeRequest<IGetUserAgenciesResponse>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/Agency/GetUserAgencies`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async getUserView(request: IGetUserViewRequest): Promise<IGetUserViewResponse> {
        return this.invokeRequest<IGetUserViewResponse>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/User/GetUserView`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async login(request: ILoginRequest): Promise<ILoginResponse> {
        return this.invokeRequest<ILoginResponse>({
            // This will skip over injecting an access token into the header.
            requireAuthentication: false,
            method: "POST",
            url: `${this.url}/Account/Login`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async logOutWithDetails(request: ILogoutRequest): Promise<void> {
        this.invokeRequest<void>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/Account/LogOutWithDetails`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async rebuildReportSearchIndex(query: IRebuildReportSearchIndexQueryParameters): Promise<boolean> {
        const params = new URLSearchParams({
            deleteIndex: String(query.deleteIndex),
            startReportId: String(query.startReportId),
            endReportID: String(query.endReportID),
        });
        
        return this.invokeRequest<boolean>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/FormInstance/RebuildSearchIndex?${params.toString()}`,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async saveUser(request: ISaveUserRequest): Promise<ISaveUserResponse> {
        return this.invokeRequest<ISaveUserResponse>({
            requireAuthentication: true,
            method: "POST",
            url: `${this.url}/User/SaveUser`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }

    async tokenAuthenticate(request: ITokenAuthenticateRequest): Promise<ITokenAuthenticateResponse | string> {
        return this.invokeRequest<ILoginResponse>({
            requireAuthentication: false,
            method: "POST",
            url: `${this.url}/Account/TokenAuthenticate`,
            data: request,
            expectedStatus: [200, 400, 401, 404, 500]
        },
        response => response.data);
    }
}