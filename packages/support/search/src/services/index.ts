import { createService, Singleton } from "@shrub/core";

export const ISearchService = createService<ISearchService>("support-search-service");

export interface ISearchService {

}

@Singleton
export class SearchService implements ISearchService {
}