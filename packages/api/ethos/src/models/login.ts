import { IAdditionalInfo } from "./additional-info";
import { IAgency } from "./agency";
import { AuthenticationType } from "./authentication";
import { ResponseStatus } from "./response";

/** Defines the status of the login. */
export enum LoginStatus {
    success = 1,
    error = 2,
    resetPassword = 3,
    mfaRequired = 4
}

export interface ILoginError {
    readonly level: number;
    readonly errorDescription: string;
}

/** Defines the login request model. */
export interface ILoginRequest {
    readonly agencyOri: string;
    readonly applicationId?: string;
    readonly clientVersion?: string;
    readonly devideId?: string;
    readonly fingerprint?: string;
    readonly ipAddress?: string;
    readonly password: string;
    readonly passwordTypeCode?: string;
    readonly sessionID?: string;
    readonly userId?: number;
    readonly userName: string;
    readonly versionId?: string;
}

/** Defines the login response model. */
export interface ILoginResponse {
    readonly additionalInfo: IAdditionalInfo;
    readonly agency: IAgency;
    readonly applicationId: number;
    readonly authenticationType: AuthenticationType;
    readonly email: string;
    readonly errors?: Array<ILoginError>;
    readonly externalUserId: string;
    readonly firstName: string;
    readonly fullName: string;
    /** This will be set to the users.id from the ethos db users table. */
    readonly id: string;
    readonly lastName: string;
    readonly loginStatus: LoginStatus;
    readonly officerId: string;
    readonly password: string;
    readonly passwordTypeCode: string;
    readonly permissionActionAliases: Array<any>;
    // TODO: add types for permissions.
    readonly permissions: Array<any>;
    readonly phone: string;
    readonly rank: string;
    readonly refreshToken: string;
    readonly roleIds: Array<number>;
    readonly status: ResponseStatus;
    readonly token: string;
    readonly userName: string;
}