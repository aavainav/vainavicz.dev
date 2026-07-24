import { ILoginResponse } from "./login";

/** Defines the type of authentication for the login. */
export enum AuthenticationType {
    default = 0,
    commandCenter = 1,
    sso = 2,
    ad = 3,
    ping = 4,
    sudo = 5
}

/** Defines the model for the token authenticate request. */
export interface ITokenAuthenticateRequest {
    readonly providerId: string;
    readonly token: string;
    readonly applicationId: number;
}

/** Defines the model for the token authenticate response. */
export interface ITokenAuthenticateResponse extends ILoginResponse { }