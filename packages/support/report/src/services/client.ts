import { IEthosResponse, ISearchResult, ReportStatus, ResponseMessage } from "@api/ethos";
import { createService, Transient } from "@shrub/core";
import { ICacheService } from "@support/workbench";

export const IReportClientService = createService<IReportClientService>("support-report-client-service");

export interface IReportClientService {
    getReportByIdentifier(id: string): Promise<IEthosResponse<ISearchResult>>;
}

@Transient
export class ReportClientService implements IReportClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService) {
    }

    public async getReportByIdentifier(reportIdentifier: string): Promise<IEthosResponse<ISearchResult>>  {
        const data = this.cacheService.tryGet<IEthosResponse<ISearchResult>>(reportIdentifier);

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
        const result: IEthosResponse<ISearchResult> = {
            status: 200,
            message: ResponseMessage.success,
            result: {
                data: [
                    {
                        author: "Jane Doe",
                        dateOfIncident: "2024-05-10",
                        form: "Crash",
                        formId: "form-001",
                        formInstanceId: 101,
                        formType: "incident",
                        incidentStreet: "123 Main St",
                        incidentCity: "Columbia",
                        incidentCounty: "Richland",
                        incidentState: "SC",
                        isSupplement: false,
                        linkReportIdentifier: "report-002",
                        reportIdentifier: "report-001",
                        status: ReportStatus.inProgress
                    }
                ],
                hasMoreRecords: false
            }
        };

        // TODO: make the duration configurable.
        this.cacheService.set(reportIdentifier, result, 60 * 1000);

        return result;
    }
}