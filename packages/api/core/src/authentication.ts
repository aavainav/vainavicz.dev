import { jwtDecode } from "jwt-decode";
import { createService, Transient } from "@shrub/core";

export const IAuthenticationService = createService<IAuthenticationService>("api-core-authentication-service");

export interface IEthosClaims {
    readonly user: string;
    readonly agencyOri: string;
    readonly sudoer: string;
    readonly role: Array<any>;
    readonly iat: any;
    readonly exp: any;
    readonly deviceId: string;
    readonly sessionid: string;
}

export const enum VerifyErrorCode {
    badToken = "bad_token",
    expired = "expired",
    invalidClaim = "invalid_claim",
    missingClaim = "missing_claim"
}

export interface IAuthenticationService {
    /** Verify the ethos jwt token. */
    verifyToken(token: string): Promise<IVerifyTokenError | IEthosClaims>;
}

/** Defines the error result for a failed token verification. */
export interface IVerifyTokenError {
    readonly error: VerifyErrorCode;
    readonly errorClaim?: string;
    readonly errorDescription: string;
}

/** @internal */
@Transient
export class AuthenticationService implements IAuthenticationService {
    async verifyToken(token: string): Promise<IVerifyTokenError | IEthosClaims> {
        try {
        const decoded = jwtDecode<IEthosClaims>(token);
        const currentTime = Date.now() / 1000;

        // Check if the expiration time is greater than current time
        if (decoded.exp > currentTime) {
            return { error: VerifyErrorCode.expired, errorDescription: "The token has expired." }
        }

        return decoded;
    } catch (error) {
        // If decoding fails, the token is malformed
        return { error: VerifyErrorCode.badToken, errorDescription: error as string };
    }
    }
}