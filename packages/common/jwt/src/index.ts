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
    return <TPayload>jwtDecode(token);
}

/* export function verifyToken<TPayload extends IJwt>(token: string, options: IVerifyTokenOptions, validate?: ValidatePayload<TPayload>): Promise<IVerifyResult<TPayload>> {
    return new Promise(resolve => {
        jwt.verify(token, options.secret, options, (err, decoded) => {
            if (err) {
                if (err.name === "TokenExpiredError") {
                    resolve({ 
                        error: VerifyErrorCode.expired,
                        errorDescription: `Token expired at ${(<any>err).expiredAt}.`
                    });
                }
                else {
                    resolve({ 
                        error: VerifyErrorCode.badToken,
                        errorDescription: err.message
                    });
                }
            }
            else if (validate) {
                validate(
                    <any>decoded, 
                    () => resolve({ payload: <any>decoded }),
                    (err, message, claim) => resolve({ error: err, errorClaim: claim, errorDescription: message }));
            }
            else {
                resolve({ payload: <any>decoded });
            }
        });
    });
} */