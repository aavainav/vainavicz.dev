import { IEthosRemoteGatewayClient, IReportHistory, ISearchReport, ReportStatus, ResponseMessage } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { ICacheService, IRequestResult } from "@support/workbench";
import { IReport } from "../../models";

export const IReportClientService = createService<IReportClientService>("area-report-client-service");

export interface IReportClientService {
    /** Gets a full report. A full report is a report that has collected data from multiple sources. */
    getFullReport: () => Promise<IRequestResult>;
    /** Gets a report from the client unique identifier. */
    getReportByIdentifier: (options: IGetReportByIdentifierOptions) => Promise<IRequestResult>;
    /** Gets the history of the report from the provided form instance id. */
    getReportHistory: (id: string) => Promise<IRequestResult>;
    /** Search for a report using a report identifier, e.g. a ticket number, violation number, collision number etc. */
    search: (reportIdentifier: string) => Promise<IRequestResult>;
}

export interface IGetReportByIdentifierOptions {
    readonly id?: number | never;
    readonly uniqueIdentifier?: string | never;
}

@Transient
export class ReportClientService implements IReportClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService,
        @IEthosRemoteGatewayClient private readonly clientService: IEthosRemoteGatewayClient) {
    }

    public async getFullReport(): Promise<any> {

    }

    public async getReportByIdentifier(options: IGetReportByIdentifierOptions): Promise<IRequestResult> {
        const { id, uniqueIdentifier } = options;

        const data = this.cacheService.tryGet<IReport>(`${uniqueIdentifier}__report-data`);

        if (data) return {  };
        
        const response = await this.clientService.getFormInstance({ 
            userId: 3,
            applicationId: 20,
            agencyori: "SC3999999",
            payload: {
                formId: id,
                formUniqueIdentifier: uniqueIdentifier,
                includeAttachments: false
            }
        });

        if (response.status === 2 && response.errors && response.errors.length > 0) {
            
        }

        // TODO: make the duration configurable.
        this.cacheService.set(key, result, 60 * 1000);

        return result;
    }

    public async getReportHistory(id: string): Promise<IReportHistory> {
        const data = this.cacheService.tryGet<IReportHistory>(`${id}__report-history`);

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

    public async search(reportIdentifier: string): Promise<ISearchReport> {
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