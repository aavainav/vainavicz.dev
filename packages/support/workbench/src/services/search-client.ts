import { createService, Transient } from "@shrub/core";

import { ICacheService } from "./cache";
import { IClientService } from "./client";

export const ISearchClientService = createService<ISearchClientService>("support-search-client-service");

export interface ISearchClientService {
    /** Gets the report from the provided report identifier. */
    getReportByIdentifier<TData>(reportIdentifier: string): Promise<ISearchResult<TData>>;
}

export interface ISearchResult<TData> {
    readonly success: boolean;
    readonly error?: "not_found" | "network" | "unexpected_response";
    readonly data?: TData;
}

@Transient
export class SearchClientService implements ISearchClientService {
    constructor(
        @ICacheService private readonly cacheService: ICacheService,
        @IClientService private readonly clientService: IClientService) {
    }

    public async getReportByIdentifier<TData>(reportIdentifier: string): Promise<ISearchResult<TData>>  {
        const data = this.cacheService.tryGet<TData>(reportIdentifier);

        if (data) {
            return { 
                success: true, 
                data
            };
        }

        return await this.clientService.get({ url: `/api/search/reports/${reportIdentifier}` })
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
            });
    }
}