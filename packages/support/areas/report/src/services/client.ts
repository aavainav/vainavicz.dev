import { IAttachment, IEthosResponse, IFormInstance, ReportStatus, ResponseMessage } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { ICacheService } from "@support/workbench";

export const IReportClientService = createService<IReportClientService>("support-report-client-service");

export interface IReportClientService {
    getReportByIdentifier(id: string): Promise<IEthosResponse<IGetReportResponse>>;
}

/** The get report response model. */
export interface IGetReportResponse {
    readonly attachments: Array<IAttachment>;
    readonly formInstance: IFormInstance;
}

@Transient
export class ReportClientService implements IReportClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService) {
    }

    public async getReportByIdentifier(reportIdentifier: string): Promise<IEthosResponse<IGetReportResponse>>  {
        const data = this.cacheService.tryGet<IEthosResponse<IGetReportResponse>>(reportIdentifier);

        //return await this.clientService.get({ url: `/api/search/reports/${reportIdentifier}` })
        if (data) return data;
        
        /* return await this.clientService.get({ url: `/api/search/reports/${reportIdentifier}` })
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
        this.cacheService.set(reportIdentifier, result, 60 * 1000);

        return result;
    }
}