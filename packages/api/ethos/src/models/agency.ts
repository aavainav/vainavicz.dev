import { IAdditionalInfo } from "./additional-info";
import { IEthosRequest } from "./request";
import { IEthosResponse } from "./response";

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

/** Defines the add agency request model. */
export interface IAddAgencyRequest extends IEthosRequest<any> {
    /** The agency to add. */
    readonly model: IAgency;
    readonly correlationId?: string;
}

/** Defines the add agency response model. */
export interface IAddAgencyResponse extends IEthosResponse<any> { }

export interface IGetUserAgenciesRequest extends IEthosRequest<any> {
    readonly oris: Array<string>;
}

/** Defines the get agencies response model. */
export interface IGetAgenciesResponse extends IEthosResponse<any> {
    readonly agencies: Array<Pick<IAgency, "name" | "ori">>;
}

/**
 * Defines the get agencies list response. The difference between getAgencies and getAgenciesList is that 
 * getAgenciesList will return the full model, where as getAgencies will just return a name/ori pair.
 */
export interface IGetAgenciesListResponse extends IEthosResponse<any> {
    readonly agencies: Array<IAgency>;
}

/** Defines the get user agencies response model. This is a list of agencies linked to the users account. */
export interface IGetUserAgenciesResponse extends IGetAgenciesResponse { }