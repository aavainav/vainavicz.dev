import { IAdditionalInfo } from "./additional-info";
import { IAgency } from "./agency";
import { IEthosFlatRequest } from "./request";
import { IEthosFlatResponse } from "./response";
import { IRole } from "./role";

/** The status of the user. */
export enum UserStatus {
    enabled = 0,
    disabled = 1,
    enabledLocked = 2
}

/** Defines the model of a user. */
export interface IUser {
    readonly id: number;
    readonly additionalInfo: IAdditionalInfo;
    readonly agencies: Array<IAgency>;
    readonly badgeId: string; 
    readonly disabled: boolean;
    readonly email: string;
    readonly externalUserId: string;
    readonly firstName: string;
    readonly fullName: string;
    readonly lastName: string;
    readonly officerId: string;
    readonly phone: string;
    readonly roles: Array<IRole>;
    readonly status: UserStatus;
    readonly userName: string;
}

/** Defines the get users request model. */
export type IGetUsersRequest = IEthosFlatRequest<IGetUsersRequestPayload>;
/** Defines the get users request payload model. */
export interface IGetUsersRequestPayload {
    readonly agencyOriFilter?: string;
    readonly userOnly: boolean;
}

/** Defines the get users response model. */
export type IGetUsersResponse = IEthosFlatResponse<IGetUsersResponsePayload>;
/** Defines the get users response payload model. */
export interface IGetUsersResponsePayload {
    readonly users: Array<IUser>;
}

/** Defines the get user view request model. */
export type IGetUserViewRequest = IEthosFlatRequest<IGetUserViewRequestPayload>;
/** Defines the get user view request payload model. */
export interface IGetUserViewRequestPayload {
    readonly userViewId: number;
}

/** Defines the get user view response model. */
export type IGetUserViewResponse = IEthosFlatResponse<IGetUserViewResponsePayload>;
/** Defines the get user view response payload model. */
export interface IGetUserViewResponsePayload {
    readonly user: IUser;
}

/** Defines the saving the user details request model. */
export type ISaveUserRequest = IEthosFlatRequest<ISaveUserRequestPayload>;
/** Defines the saving the user details request payload model. */
export interface ISaveUserRequestPayload {
    readonly user: IUser;
    readonly sendEthosTemporaryPassword: boolean;
}

export interface ISaveUserResponse extends IGetUserViewResponse { }