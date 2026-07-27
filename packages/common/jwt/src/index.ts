import { jwtDecode } from "jwt-decode";

//export type ValidatePayload<TPayload> = (payload: TPayload, accept: () => void, reject: (err: VerifyErrorCode, message: string, claim?: string) => void) => void;

export const enum VerifyErrorCode {
    badToken = "bad_token",
    expired = "expired",
    invalidClaim = "invalid_claim",
    missingClaim = "missing_claim"
}

/** Defines the Json web token payload. */
export interface IJwtPayload {
    iss?: string;
    sub?: string;
    aud?: string[] | string;
    exp?: number;
    nbf?: number;
    iat?: number;
    jti?: string;
}

export interface IVerifyResult<TPayload extends IJwtPayload> {
    readonly payload?: TPayload;
    readonly error?: VerifyErrorCode;
    readonly errorClaim?: string;
    readonly errorDescription?: string;
}

/** Returns a decoded token without verifying the content. */
export function decodeToken<TPayload = IJwtPayload>(token: string): TPayload {
    return jwtDecode<TPayload>(token, { header: true });
}

/** A function to get the time in seconds since epoch. */
export function now() { return Math.floor(Date.now() / 1000); }

/** Verify the token to check if the token has expired. */
export function verifyToken<TPayload extends IJwtPayload>(token: string): Promise<IVerifyResult<TPayload>> {
    return new Promise(resolve => {
        try {
            const decoded = decodeToken<TPayload>(token);
            const currentTime = now();

            // Check if the expiration time is greater than current time
            if (decoded.exp && currentTime > decoded.exp) {
                return resolve({ error: VerifyErrorCode.expired, errorDescription: "The token has expired." });
            }

            return resolve({ payload: decoded });
        } catch (error) {
            // If decoding fails, the token is malformed
            return resolve({ error: VerifyErrorCode.badToken, errorDescription: error as string });
        }
    });
}