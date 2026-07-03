import { createService, Singleton } from "@shrub/core";
import { ISearchClientService } from "./search-client";

import { ISearch, SearchModel } from "../models/search";

export const ISearchService = createService<ISearchService>("support-search-service");

export interface ISearchService {
    searchReport(reportIdentifier: string): Promise<ISearch>;
}

@Singleton
export class SearchService implements ISearchService {
    constructor(@ISearchClientService private readonly clientService: ISearchClientService) {
    }

    async searchReport(reportIdentifier: string): Promise<ISearch> {
        const result = await this.clientService.getReportByIdentifier(reportIdentifier);

        if (result.errors && result.errors.length > 0) {
            throw new Error(`Failed to search report with identifier "${reportIdentifier}".`);
        }

        return SearchModel.create({ reportIdentifier: reportIdentifier });
    }
}