import { 
    IAgency,
    ICodeList,
    ICodeListValue,
    IEthosRemoteGatewayClient,
    IFilterComposition,
    IFormConfiguration,
    IFormInstance,
    IIndexedDbData, 
    ILoginResponse, 
    IReportHistory, 
    ISearchReport, 
    ITicketNumber, 
    IUser, 
    LoginStatus,
    LogoutType,
    ResponseStatus 
} from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { ICacheService } from "../cache";
import { ISessionService } from "../session";

export const IEthosClientService = createService<IEthosClientService>("workbench-ethos-client-service");

export interface IEthosClientService {
    /** Add an agency to the ethos system. */
    addAgency: (agency: IAgency) => Promise<IAddResult>;
    /** Gets the list of agencies in a name/ori pair. */
    getAgencies: () => Promise<IGetResult<Array<Pick<IAgency, "name" | "ori">>>>;
    /** Gets the list of agencies. */
    getAgencyList: () => Promise<IGetResult<Array<IAgency>>>;
    /** Gets a list of configuration ids assigned to the user for the agency they are logged into. */
    getAssignedFormConfigurationIds: () => Promise<IGetResult<Array<number>>>;
    /** Gets a collection of code lists. */
    getCodeLists: () => Promise<IGetResult<Array<ICodeList>>>;
    /** Gets the collection of values for the provided code list id. */
    getCodeListValuesById: (codeListId: number) => Promise<IGetResult<Array<ICodeListValue>>>;
    /** Gets the form configuration by id. */
    getFormConfigurationById: (formConfigurationId: number) => Promise<IGetResult<IFormConfiguration>>;
    /** Gets any records of indexed db data for the provided user id. */
    getIndexedDbDataByUserId: (userId: number) => Promise<IGetResult<Array<IIndexedDbData>>>;
    /** Gets a report from the client unique identifier. */
    getReportByIdentifier: (options: IGetReportByIdentifierOptions) => Promise<IGetResult<IFormInstance>>;
    /** Gets the history of the report from the provided form instance id. */
    getReportHistoryById: (reportId: number) => Promise<IGetResult<Array<IReportHistory>>>;
    /** Gets a list of ticket numbers. */
    getTicketNumberList: (options: ITicketNumberListOptions) => Promise<IGetResult<ITicketNumberListResult>>;
    /** Gets the specified user details from the provided user id. */
    getUser: (userId: number) => Promise<IGetResult<IUser>>;
    /** Gets a collection of users. */
    getUsers: () => Promise<IGetResult<Array<IUser>>>;
    /** Log into the ethos system. */
    login: (options: ILoginOptions) => Promise<ILoginResult<ILoginResponse>>;
    /** Log out of the ethos system. Note: we set undefined for the result because ethos returns nothing when logging out. */
    logout: () => Promise<ILogoutResult<undefined>>;
    /** Reindexes the report in kibana. */
    rebuildReportSearchIndex: (startReportId: number, endReportId: number) => Promise<boolean>;
    /** Save the user details. */
    saveUser: (options: ISaveUserOptions) => Promise<IGetResult<IUser>>;
    /** Search for a report using a report identifier, e.g. a ticket number, violation number, collision number etc. */
    search: (options: ISearchOptions) => Promise<ISearchResult<Array<ISearchReport>>>;
}

export interface IAddResult {
    readonly success: boolean;
    readonly error?: string;
}

export interface IGetReportByIdentifierOptions {
    readonly uniqueIdentifier: string;
}

export interface IGetResult<TResult> {
    readonly success: boolean;
    readonly result?: TResult;
    readonly error?: string; 
}

/** The option for logging in. */
export interface ILoginOptions {
    /** The agencyori used to login to the specific agency. */
    readonly agencyOri: string;
    /** The username. */
    readonly username: string;
    /** The password. */
    readonly password: string;
}

/** Defines the options for searching for a report. */
export interface ISearchOptions {
    readonly dateOfIncident?: string;
    readonly driverFirstName?: string;
    readonly driverLastName?: string; 
    readonly incidentCity?: string;
    readonly incidentCounty?: string;
    readonly incidentStreet?: string;
    readonly reportIdentifier?: string;
}

export interface ITicketNumberListOptions {
    readonly pageNumber: number;
    readonly pageSize: number;
    readonly filter?: IFilterComposition;
}

/** Defines a single page of ticket numbers along with the total number of records available. */
export interface ITicketNumberListResult {
    readonly data: Array<ITicketNumber>;
    readonly totalRecords: number;
}

/** The result of logging in. */
export interface ILoginResult<TResult> extends IGetResult<TResult> { }
/** The result of logging out. */
export interface ILogoutResult<TResult> extends IGetResult<TResult> { }
export interface ISearchResult<TResult> extends IGetResult<TResult> { }

export interface ISaveUserOptions {
    readonly user: IUser;
    readonly sendEthosTemporaryPassword: boolean;
}

@Transient
export class EthosClientService implements IEthosClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService,
        @IEthosRemoteGatewayClient private readonly clientService: IEthosRemoteGatewayClient,
        @ISessionService private readonly sessionService: ISessionService) {
    }

    public async addAgency(agency: IAgency): Promise<IAddResult> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.addAgency({
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            model: agency
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success) return { success: true };

        return { success: false, error: `There was an issue adding the agency.`};
    }

    public async getAgencies(): Promise<IGetResult<Array<Pick<IAgency, "name" | "ori">>>> {
        const key = `agencies-list`;
        const data = this.cacheService.tryGet<Array<Pick<IAgency, "name" | "ori">>>(key);

        if (data) return { success: true, result: data };

        // The base ethos details are not required to get the agencies list.
        const response =  await this.clientService.getAgencies({
            userId: 0,
            applicationId: 0,
            agencyOri: "",
            payload: undefined
        });

        if (response.status === ResponseStatus.error) {
            // Even though there is an error we will still return an empty list.
            // TODO: log the error message somewhere?
            return { success: true, result: [] };
        }

        return { success: true, result: response.agencies };
    }

    public async getAgencyList(): Promise<IGetResult<Array<IAgency>>> {
        // The base ethos details are not required to get the agencies list.
        const response =  await this.clientService.getAgencyList({
            userId: 0,
            applicationId: 0,
            agencyOri: "",
            payload: undefined
        });

        if (response.status === ResponseStatus.error) {
            // Even though there is an error we will still return an empty list.
            // TODO: log the error message somewhere?
            return { success: true, result: [] };
        }

        return { success: true, result: response.agencies };
    }

    public async getAssignedFormConfigurationIds(): Promise<IGetResult<Array<number>>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getAssignedConfigurationsUpdate({
            userId: parseInt(userSession.userId),
            agencyOri: userSession.agencyOri,
            filterRoleAgency: false
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            const configurationIds = response.payload.configurationIds;

            if (configurationIds && configurationIds.length === 0) {
                return { success: false, error: "No form configurations ids were returned." };
            }

            return { success: true, result: configurationIds };
        }

        return { success: false, error: "Could not fetch the form configuration ids."};
    }

    public async getCodeLists(): Promise<IGetResult<Array<ICodeList>>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getCodeLists();

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            return { success: true, result: response.payload.codeLists };
        }

        return { success: false, error: `There was an issue fetching the code lists.`};
    }

    public async getCodeListValuesById(codeListId: number): Promise<IGetResult<Array<ICodeListValue>>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getCodeListValuesById({
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            codeListId: codeListId
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.codeListValues) {
            return { success: true, result: response.codeListValues };
        }

        return { success: false, error: `Could not fetch the values for the code list id: ${codeListId}`};
    }

    public async getFormConfigurationById(formConfigurationId: number): Promise<IGetResult<IFormConfiguration>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getFormConfiguration({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            payload: formConfigurationId
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            return { success: true, result: response.payload };
        }

        return { success: false, error: `Could not fetch the form configuration with the id: ${formConfigurationId}`};
    }

    public async getIndexedDbDataByUserId(userId: number): Promise<IGetResult<Array<IIndexedDbData>>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getIndexedDbData({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            userIdQuery: userId
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.indexedDbData) {
            return { success: true, result: response.indexedDbData };
        }

        return { success: false, error: `Could not fetch indexeddbdata for user id: ${userId}`};
    }

    public async getReportByIdentifier(options: IGetReportByIdentifierOptions): Promise<IGetResult<IFormInstance>> {
        const { uniqueIdentifier } = options;

        const key = `${uniqueIdentifier}__form-instance-data`;
        const data = this.cacheService.tryGet<IFormInstance>(key);

        if (data) return { success: true, result: data };
        
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getFormInstance({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            payload: {
                // id needs to be set, otherwise this call will error on the ethos side.
                id: 0,
                formId: 0,
                formUniqueIdentifier: uniqueIdentifier ?? "",
                // TODO: handle attachments
                includeAttachments: false
            }
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            // TODO: handle attachments.
            const formInstance = response.payload.formInstance;
            // TODO: make the duration configurable.
            this.cacheService.set<IFormInstance>(key, formInstance);

            return { success: true, result: formInstance };
        }

        return { success: false, error: `Could not fetch report data for report id: ${uniqueIdentifier}`};
    }

    public async getReportHistoryById(reportId: number): Promise<IGetResult<Array<IReportHistory>>> {
        const key = `${reportId}__report-history`;
        const data = this.cacheService.tryGet<Array<IReportHistory>>(key);

        if (data) return { success: true, result: data };

        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getReportHistory({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            payload: {
                formInstanceId: reportId,
                showErrors: false
            }
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            // TODO: make the duration configurable.
            const histories = response.payload;
            this.cacheService.set<Array<IReportHistory>>(key, histories);

            return { success: true, result: histories };
        }

        return { success: false, error: `Could not fetch the report history for report id: ${reportId}`};
    }

    public async getTicketNumberList(options: ITicketNumberListOptions): Promise<IGetResult<ITicketNumberListResult>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getTicketNumberList({
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            payload: {
                pageNumber: options.pageNumber,
                pageSize: options.pageSize,
                filter: options.filter
            }
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            return { success: true, result: { data: response.payload.data, totalRecords: response.payload.totalRecords } };
        }

        return { success: false, error: `Could not fetch the ticket number list.`};
    }

    public async getUser(userId: number): Promise<IGetResult<IUser>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getUserView({
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            userViewId: userId
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success) {
            return { success: true, result: response.user };
        }

        return { success: false, error: `Could not fetch the user for id: ${parseInt(userSession.userId)}`};
    }

    public async getUsers(): Promise<IGetResult<Array<IUser>>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.getUsers({
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            userOnly: false
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success) {
            return { success: true, result: response.users };
        }

        return { success: false, error: `Could not fetch the collection of users: ${parseInt(userSession.userId)}`};
    }

    public async login(options: ILoginOptions): Promise<ILoginResult<ILoginResponse>> {
        const response = await this.clientService.login({ agencyOri: options.agencyOri, userName: options.username, password: options.password });

        if (response.loginStatus === LoginStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] && response.errors[0].errorDescription }
        }

        return { success: true, result: response }
    }

    public async logout(): Promise<ILogoutResult<undefined>> {
        try {
            // TODO: add logout options in the future? right now just hardcode the request.
            await this.clientService.logOutWithDetails({ deviceId: "", logoutType: LogoutType.normal });
        } catch (error) {
            return { success: false, error: String(error) };
        }
        
        return { success: true };
    }

    public async rebuildReportSearchIndex(startReportId: number, endReportId: number): Promise<boolean> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        return await this.clientService.rebuildReportSearchIndex({
            deleteIndex: false,
            startReportId: startReportId,
            endReportID: endReportId
        });
    }

    public async saveUser(options: ISaveUserOptions): Promise<IGetResult<IUser>> {
        const userSession = this.sessionService.currentSession;

        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.saveUser({
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            user: options.user,
            sendEthosTemporaryPassword: options.sendEthosTemporaryPassword
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success) {
            return { success: true, result: response.user };
        }

        return { success: false, error: `Failed to save the user details for user: ${options.user.userName}`};
    }

    public async search(options: ISearchOptions): Promise<ISearchResult<Array<ISearchReport>>> {
        const userSession = this.sessionService.currentSession;
        if (!userSession) throw new Error("A user session is required in order to make api calls.");

        const response = await this.clientService.findAReportSearch({ 
            userId: parseInt(userSession.userId),
            applicationId: userSession.applicationId,
            agencyOri: userSession.agencyOri,
            payload: {
                onlyShowLockedReports: false,
                dateOfIncident: options.dateOfIncident,
                driverFirstName: options.driverFirstName,
                driverLastName: options.driverLastName, 
                incidentCity: options.incidentCity,
                incidentCounty: options.incidentCounty,
                incidentStreet: options.incidentStreet,
                reportIdentifier: options.reportIdentifier,
                searchMode: "strict"
            }
        });

        if (response.status === ResponseStatus.error && response.errors && response.errors.length > 0) {
            return { success: false, error: response.errors[0] ? response.errors[0].errorDescription : "" };
        }

        if (response.status === ResponseStatus.success && response.payload) {
            return { success: true, result: response.payload.data };
        }

        // TODO: It's possible that report identifier in undefined. Update the message.
        return { success: false, error: `Failed to search for report identifier: ${options.reportIdentifier}`};
    }
}