import { IEthosResponse, ISearchResult, ResponseMessage, ReportStatus } from "@api/ethos";
import { createService, Transient } from "@shrub/core";

import { ICacheService } from "./cache";
//import { IClientService } from "./client";

export const ISearchClientService = createService<ISearchClientService>("support-search-client-service");

export interface ISearchClientService {
    /** Gets the report from the provided report identifier. */
    getReportByIdentifier(reportIdentifier: string): Promise<IEthosResponse<ISearchResult>>;
}

@Transient
export class SearchClientService implements ISearchClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService) {
    }

    public async getReportByIdentifier(reportIdentifier: string): Promise<IEthosResponse<ISearchResult>>  {
        const data = this.cacheService.tryGet<IEthosResponse<ISearchResult>>(reportIdentifier);

        if (data) return data;
        
        /* return await this.clientService.get({ url: `/api/search/reports/${reportIdentifier}` })
            .then(result => {
                if (!result.response || result.response.status !== 200) {
                    return {
                        success: false,
                        error: "not_found"
                    };
                }

                // Cache the result for 1 minute. TODO: Make this configurable.
                this.cacheService.set(reportIdentifier, result.response.data, 60 * 1000);
                return {
                    success: true,
                    data: result.response.data
                };
            }); */

        // TODO: Remove this once the search API is implemented.
        // return sample data for now.
        const result: IEthosResponse<ISearchResult> = {
            status: 200,
            message: ResponseMessage.success,
            result: {
                data: [
                    {
                        author: "Jane Doe",
                        dateOfIncident: "2024-05-10",
                        form: "Supplemental Report",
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

        this.cacheService.set(reportIdentifier, result, 60 * 1000);

        return result;
    }
}