import { createService, Singleton } from "@shrub/core";

export const IS438CitationService = createService<IS438CitationService>("forms-s438-citation-service");

export interface IS438CitationService {
    
}


@Singleton
export class S438CitationService implements IS438CitationService {
}