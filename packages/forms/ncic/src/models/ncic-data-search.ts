export enum NcicSearchType {
    Person,
    Vehicle
}

export interface INcicDataSearch {
    readonly searchTerm: string;
}
