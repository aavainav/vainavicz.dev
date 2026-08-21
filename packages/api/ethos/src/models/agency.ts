import { IAdditionalInfo } from "./additional-info";
import { IEthosFlatRequest } from "./request";
import { IEthosEmptyResponse, IEthosFlatResponse, IEthosResponse } from "./response";

/** Defines the model of an agency. */
export interface IAgency {
    readonly additionalInfo: IAdditionalInfo;
    readonly address1: string;
    readonly address2: string;
    readonly applicationId: number;
    readonly city: string;
    readonly name: string;
    readonly ori: string;
    // TODO: add type for permissions later.
    readonly permissions: Array<any>;
    readonly state: string;
    readonly userCount: number;
    readonly zip: string;
}

/** Defines the add agency request. */
export type IAddAgencyRequest = IEthosFlatRequest<IAddAgencyRequestPayload>;
/** Defines the add agency response model. */
export type IAddAgencyResponse = IEthosEmptyResponse;

/** Defines the add agency payload model. */
export interface IAddAgencyRequestPayload {
    /** The agency to add. */
    readonly model: IAgency;
    readonly correlationId?: string;
}

/** Defines the add agency request. */
export type IGetUserAgenciesRequest = IEthosFlatRequest<IGetUserAgenciesRequestPayload>;

/** Defines the get user agencies request payload model. */
export interface IGetUserAgenciesRequestPayload {
    readonly oris: Array<string>;
}

/** Defines the get agencies response. */
export type IGetAgenciesResponse = IEthosFlatResponse<IGetAgenciesResponsePayload>;

/** Defines the get agencies response payload model. */
export interface IGetAgenciesResponsePayload extends IEthosResponse<any> {
    readonly agencies: Array<Pick<IAgency, "name" | "ori">>;
}

/**
 * Defines the get agencies list response model.
 * 
 * The difference between `getAgencies` and `getAgenciesList` is that 
 * getAgenciesList will return the full model, where as getAgencies will just return a name/ori pair.
 */
export type IGetAgenciesListResponse = IEthosFlatResponse<IGetAgenciesListResponsePayload>;

/** Defines the get agencies list response payload model. */
export interface IGetAgenciesListResponsePayload extends IEthosResponse<any> {
    readonly agencies: Array<IAgency>;
}

/** Defines the get user agencies response model. This is a list of agencies linked to the users account. */
export interface IGetUserAgenciesResponse extends IGetAgenciesResponse { }