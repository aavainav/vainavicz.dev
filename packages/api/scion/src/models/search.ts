/** Defines the body of the search request to scion api. */
export interface ISearchRequest {
    /** The start date for the import date range search. */
    readonly startDate: string;
    /** The end date for the import date range search. */
    readonly endDate: string;
}

export interface ISearchResponse {
    /** If successful, returns an array of master record numbers used to extract the report from the SCION api. */
    readonly masterRecordNumbers: Array<string>;
    /** If an unsuccessful response, return the type. */
    readonly type: string;
    /** If an unsuccessful response, return the title. */
    readonly title: string;
    /** If an unsuccessful response, return the status. */
    readonly status: number;
    /** If an unsuccessful response, return any errors. */
    readonly errors: object;
    /** If an unsuccessful response, return the trace id. */
    readonly traceId: string;
}