import { createService, Singleton } from "@shrub/core";

export const ISearchService = createService<ISearchService>("support-search-service");

export interface ISearchService {
    /** Gets the report from the provided id. */
    getReport<TData>(id: string): Promise<ISearchResult<TData>>;
    /** Gets the report from the provided report identifier. */
    getReportByIdentifier<TData>(reportIdentifier: string): Promise<ISearchResult<TData>>;
}

export interface ISearchResult<TData> {
    readonly success: boolean;
    readonly error?: "not_found" | "network" | "unexpected_response";
    readonly data?: TData;
}

@Singleton
export class SearchService implements ISearchService {
    public async getReport<TData>(id: string): Promise<ISearchResult<TData>> {
        return { success: true };
    }

    public async getReportByIdentifier<TData>(reportIdentifier: string): Promise<ISearchResult<TData>> {
        return { success: true, data: await this.fetchReport() };
    }

    private async fetchReport(): Promise<any>  {
        return {
            name: "",
            version: "",
            data: ""
        };
    }
}