import { IAdditionalInfo } from "./additional-info";
import { IAgency } from "./agency";
import { IEthosRequest } from "./request";
import { IEthosResponse } from "./response";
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

export interface IGetUsersRequest extends IEthosRequest<any> {
    readonly agencyOriFilter?: string;
    readonly userOnly: boolean;
}

export interface IGetUsersResponse extends IEthosResponse<any> {
    readonly users: Array<IUser>;
}

export interface IGetUserViewRequest extends IEthosRequest<any> {
    readonly userViewId: number;
}

export interface IGetUserViewResponse extends IEthosResponse<any> {
    readonly user: IUser;
}

/** Defines the model for saving the user details. */
export interface ISaveUserRequest extends IEthosRequest<any> {
    readonly user: IUser;
    readonly sendEthosTemporaryPassword: boolean;
}

export interface ISaveUserResponse extends IGetUserViewResponse { }