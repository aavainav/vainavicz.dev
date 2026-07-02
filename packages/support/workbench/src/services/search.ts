import { createService, Singleton } from "@shrub/core";
import { ISearch } from "../models/search";
import { ISearchClientService } from "./search-client";

export const ISearchService = createService<ISearchService>("support-search-service");

export interface ISearchService {
    searchReport<TData>(reportIdentifier: string): Promise<ISearch>;
}

@Singleton
export class SearchService implements ISearchService {
    constructor(@ISearchClientService private readonly clientService: ISearchClientService) {
    }

    async searchReport<TData>(reportIdentifier: string): Promise<ISearch> {
        const result = await this.clientService.getReportByIdentifier<TData>(reportIdentifier);

        if (!result.success) {
            throw new Error(`Failed to search report with identifier "${reportIdentifier}".`);
        }

        return result.data as ISearch;
    }
}