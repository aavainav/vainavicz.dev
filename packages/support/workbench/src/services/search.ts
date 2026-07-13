import { createService, Singleton } from "@shrub/core";

//type Mutable<T> = { -readonly [P in keyof T]: T[P] };

export const ISearchService = createService<ISearchService>("workbench-search-service");

export interface ISearchService {
}

@Singleton
export class SearchService implements ISearchService {
}