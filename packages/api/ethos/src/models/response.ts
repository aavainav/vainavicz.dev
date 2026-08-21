/** Defines the response error level. */
export enum ResponseErrorLevel {
    critical = 1,
    warning = 2,
    information = 3
}

/** Enum representing possible response messages from the API. */
export enum ResponseMessage {
    /** An error occurred during the API request. */
    error = "error",
    /** The API request failed. */
    failure = "failure",
    /** The API request was invalid. */
    invalidRequest = "invalid_request",
    /** The requested form was not found. */
    formNotFound = "form_not_found",
    /** The API request was successful. */
    success = "success"
}

/** Enum representing the possible error messages returned from ethos. */
export enum ResponseErrorMessage {
    /** The account is disabled web response error message. */
    accountDisabled = "webserviceResponse.accountDisabled",
    /* The account locked web response error message. */
    accountLocked = "webserviceResponse.accountLocked",
    /** Invalid login info web response error message. */
    invalidLoginInfo = "webserviceResponse.invalidLoginInfo",
    /** A password reset is required response error message. */
    passwordResetRequired = "webserviceResponse.passwordResetRequired"
}

/** Defines the status returned with the response. */
export enum ResponseStatus {
    success = 1,
    error = 2,
    serverError = 3,
    operationFailed = 4
}

/** Defines the generic response error model. */
export interface IResponseError {
    readonly level: ResponseErrorLevel;
    readonly errorDescription: string;
    readonly errorVariables?: IResponseErrorVariables;
}

/** Defines any response error variables. */
export interface IResponseErrorVariables {
    readonly errorVariables: { 
        readonly [key: string]: string;
        readonly accountLockoutTimeInMinutes: string; 
    }
}

/** Defines the Ethos API response where a payload is not expected. */
export type IEthosEmptyResponse = Pick<IEthosResponse<any>, "status" | "errors">;
/** Defines the Ethos API response where the payload is flattened and not set under the payload property. */
export type IEthosFlatResponse<TPayload> = Pick<IEthosResponse<any>, "status" | "errors"> & TPayload;

/** The structure of an Ethos API response. */
export interface IEthosResponse<TPayload> {
    /** The HTTP status code of the API response. */
    readonly status: ResponseStatus;
    /** A message describing the result of the API request. */
    readonly message: ResponseMessage;
    /** The result of the API request, if successful. */
    readonly payload?: TPayload;
    /** Error message(s), if the API request was not successful. */
    readonly errors?: Array<IResponseError>;
}

/** Create a new Ethos API response object. */
export function createResponse<TPayload>(status: number, message: ResponseMessage, payload?: TPayload, errors?: Array<IResponseError>): IEthosResponse<TPayload> {
    return {
        status,
        message,
        payload,
        errors
    };
}