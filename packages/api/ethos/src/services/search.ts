import { createService, Singleton } from "@shrub/core";

import { IEthosResponse, ResponseMessage } from "../models/response";
import { ReportStatus } from "../models/report-status";
import { ISearchResult } from "../models/search";

export const ISearchService = createService<ISearchService>("api-ethos-search-service");

export interface ISearchService {
    search(query: string): Promise<IEthosResponse<ISearchResult>>;
}

@Singleton
export class SearchService implements ISearchService {
    async search(query: string): Promise<IEthosResponse<ISearchResult>> {
        // Implement the search logic here, possibly making an API call to the Ethos API
        // For now, return a mock result
        return {
            status: 200,
            message: ResponseMessage.success,
            payload: {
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
    }
}