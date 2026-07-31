/** Defines the status returned with the response. */
export enum ResponseStatus {
    success = 1,
    error = 2,
    serverError = 3,
    operationFailed = 4
}

export interface IScuttiesResponse<TPayload> {
    /** The HTTP status code of the API response. */
    readonly status: ResponseStatus;
    /** The result of the API request, if successful. */
    readonly payload?: TPayload;
}