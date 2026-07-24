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

/** Defines the login request model. */
export interface ILoginRequest {
    readonly agencyOri: string;
    readonly applicationId: string;
    readonly clientVersion?: string;
    readonly devideId?: string;
    readonly fingerprint?: string;
    readonly ipAddress?: string;
    readonly password: string;
    readonly passwordTypeCode?: string;
    readonly sessionID?: string;
    readonly userId: null;
    readonly userName: string;
    readonly versionId?: string;
}

/** Defines the login response model. */
export interface ILoginResponse {
    readonly additionalInfo: any;
    readonly agency: IAgency;
    readonly applicationId: number;
    readonly authenticationType: AuthenticationType;
    readonly email: string;
    readonly errors?: Array<string>;
    readonly externalUserId: string;
    readonly firstName: string;
    readonly fullName: string;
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
    readonly status: ResponseStatus;
    readonly token: string;
    readonly userName: string;
}