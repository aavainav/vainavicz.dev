import { IAttachment, IEthosResponse, IFormInstance, IReportHistory, ISearchReport, ReportStatus, ResponseMessage } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { ICacheService } from "@support/workbench";

export const IReportClientService = createService<IReportClientService>("area-report-client-service");

export interface IReportClientService {
    /** Gets a report from the client unique identifier. */
    getReportByIdentifier: (uniqueIdentifier: string) => Promise<IEthosResponse<IGetReportResponse>>;
    /** Gets the history of the report from the provided form instance id. */
    getReportHistory: (id: string) => Promise<IEthosResponse<IGetReportHistoryResponse>>;
    /** Search for a report using a report identifier, e.g. a ticket number, violation number, collision number etc. */
    search: (reportIdentifier: string) => Promise<IEthosResponse<any>>;
}

/** The get report response model. */
export interface IGetReportResponse {
    /** A collection of attachments for the report. */
    readonly attachments: Array<IAttachment>;
    /** The form instance. */
    readonly formInstance: IFormInstance;
}

export interface IGetReportHistoryResponse {
    /** The total count of history logs. */
    readonly totalCount: number;
    /** A collection of report history logs. */
    readonly reportHistories: Array<IReportHistory>;
}

export interface ISearchRequest {
    /** An indicator to return the results of only locked reports. */
    readonly onlyShowLockedReports: boolean;
    /** The state specific report identifier, e.g. a ticket number, violation number, collision number etc. */
    readonly reportIdentifier: string;
    /** The search mode. Default to strict. */
    readonly searchMode: "strict";
}

export interface ISearchResponse {
    /** The search results. */
    readonly data: Array<ISearchReport>;
    /** Indicates if there are more records available. */
    readonly hasMoreRecords: boolean;
}

@Transient
export class ReportClientService implements IReportClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService) {
    }

    public async getReportByIdentifier(uniqueIdentifier: string): Promise<IEthosResponse<IGetReportResponse>>  {
        const key = `${uniqueIdentifier}__report-data`;
        const data = this.cacheService.tryGet<IEthosResponse<IGetReportResponse>>(key);

        if (data) return data;
        
        /* return await this.clientService.get({ url: `/FormInstance/GetFormInstance` })
            .then(result => {
                if (!result.response || result.response.status !== 200) {
                    return {

@@ -48,6 +37,38 @@ export class SearchClientService implements ISearchClientService {
                    success: true,
                    data: result.response.data
                };
            });
            }); */

        // TODO: Remove this once the search API is implemented.
        // TODO: Should I return the full report data?
        // return sample data for now.
        const result: IEthosResponse<IGetReportResponse> = {
            status: 200,
            message: ResponseMessage.success,
            payload: {
                attachments: [],
                formInstance: {
                    additionalInfo: {},
                    agencyOri: "SC3999999",
                    assignedReviewUser: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                    authorGroupId: 0,
                    authorUser: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                    created: "2026-07-08T00:00:00.123456+00:00",
                    createdByUser: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                    formConfigurationId: 12186,
                    formType: "FL3999999-coplogic",
                    id: 123456,
                    inboxId: "69",
                    inboxName: "UnSubmitted",
                    isSupplement: false,
                    lastUpdated: "2026-07-08T00:00:00.123456+00:00",
                    lastUpdatedByUser: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                    reviewerUser: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                    reviewerUserId: 0,
                    serializedDate: "",
                    serverMetadata: {},
                    status: ReportStatus.draft,
                    uniqueIdentifier: "",
                    version: 1,
                    wfInboxId: "69"
                }
            }
        };

        // TODO: make the duration configurable.
        this.cacheService.set(key, result, 60 * 1000);

        return result;
    }

    public async getReportHistory(id: string): Promise<IEthosResponse<IGetReportHistoryResponse>> {
        const key = `${id}__report-history`;
        const data = this.cacheService.tryGet<IEthosResponse<IGetReportHistoryResponse>>(key);

        if (data) return data;

        //const response = await this.clientService.get({ url: `/Audit/GetReportHistory` })

        const result: IEthosResponse<IGetReportHistoryResponse> = {
            status: 200,
            message: ResponseMessage.success,
            payload: {
                totalCount: 3,
                reportHistories: [
                    {
                        userName: "AutomationUser",
                        officerId: "0000-0000",
                        inboxName: "Issued",
                        actionPerformed: "issued QA Copylogic eCitation SC v1.555 20269990000000, report status issued.",
                        logDate: "2026-07-17T06:51:27.399484+00:00",
                        hasError: false
                    },
                    {
                        userName: "AutomationUser",
                        officerId: "0000-0000",
                        inboxName: "Draft",
                        actionPerformed: "printed QA Copylogic eCitation SC v1.555 20269990000000, report status draft.",
                        logDate: "2026-07-17T05:51:27.399484+00:00",
                        hasError: false
                    },
                    {
                        userName: "AutomationUser",
                        officerId: "0000-0000",
                        inboxName: "Draft",
                        actionPerformed: "created QA Copylogic eCitation SC v1.555 20269990000000, report status draft",
                        logDate: "2026-07-17T04:51:27.399484+00:00",
                        hasError: false
                    }
                ]
            }
        }

        // TODO: make the duration configurable.
        this.cacheService.set(key, result, 60 * 1000);
        return result;
    }

    public async search(reportIdentifier: string): Promise<IEthosResponse<ISearchResponse>> {
        const key = `${reportIdentifier}__search-data`;
        const data = this.cacheService.tryGet<IEthosResponse<ISearchResponse>>(key);

        if (data) return data;

        const result: IEthosResponse<ISearchResponse> = {
            status: 200,
            message: ResponseMessage.success,
            payload: {
                data: [
                    {
                        status: ReportStatus.inProgress,
                        reportIdentifier: "",
                        linkReportIdentifier: "",
                        form: "QA Coplogic eCrash SC TR 310",
                        dateOfIncident: "2026-07-09",
                        incidentStreet: "STREETNAME99",
                        incidentCounty: "ABBEVILLE",
                        incidentCity: "ABBEVILLE",
                        incidentState: "SOUTH CAROLINA",
                        author: "AutomationUser",
                        isSupplement: false,
                        formInstanceId: 12345,
                        formId: crypto.randomUUID(),
                        formType: "SC3999999-qaCoplogicECrashScTr310-3-434"
                    }
                ],
                hasMoreRecords: false
            }
        };

        return result;
    }
}