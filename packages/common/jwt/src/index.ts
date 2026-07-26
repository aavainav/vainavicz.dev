import jwt, { Algorithm, GetPublicKeyOrSecret, Secret } from "jsonwebtoken";

export { Algorithm, Secret };
export type ValidatePayload<TPayload> = (payload: TPayload, accept: () => void, reject: (err: VerifyErrorCode, message: string, claim?: string) => void) => void;

export const enum VerifyErrorCode {
    badToken = "bad_token",
    expired = "expired",
    invalidClaim = "invalid_claim",
    missingClaim = "missing_claim"
}

/** 
 * Defines a Json Web Token used by the system and is based on the JWT spec with some custom claims.
 * https://tools.ietf.org/html/rfc7519#section-4.1.
 */
export interface IJwt {
    /** Identifies the principal that is the subject of the token. */
    readonly sub?: string;
    /** The client id that requested the token. */
    readonly cid?: string;
    /** The expiration time for the token represented as the number of seconds since epoch. */
    readonly exp: number;
    /** A unique identifier for the JWT. */
    readonly jti?: string; 
    /** A list of granted scopes for the token. */
    readonly scp?: string[];    
}

export interface IVerifyTokenOptions {
    /**A list of allowed JWT signing algorithms. */
    readonly algorithms: Algorithm[];
    /** An optional audience to compare with the token's aud claim. */
    readonly audience?: string | RegExp | [string | RegExp, ...(string | RegExp)[]] | undefined;
    /** An optional client id to compare with the token's cid claim. */
    readonly client?: string;
    /** An optional number of seconds to tolerate when checking the nbf and exp claims. */
    readonly clockTolerance?: number;
    /** An optional audience to compare with the token's iss claim. */
    readonly issuer?: string | [string, ...(string[])] | undefined;
    /** An optional OIDC nonce value to compare with the token's nonce claim. */
    readonly nonce?: string;
    /** The secret or public key used to verify the signed token. */
    readonly secret: string | Buffer | GetPublicKeyOrSecret;
    /** An optional subject to compare with the token's sub claim.*/
    readonly subject?: string;
}

export interface IVerifyResult<TPayload extends IJwt> {
    readonly payload?: TPayload;
    readonly error?: VerifyErrorCode;
    readonly errorClaim?: string;
    readonly errorDescription?: string;
}

/** Returns a decoded token without verifying the content. */
export function decodeToken<TPayload>(token: string): TPayload {
    return <TPayload>jwt.decode(token);
}

export function verifyToken<TPayload extends IJwt>(token: string, options: IVerifyTokenOptions, validate?: ValidatePayload<TPayload>): Promise<IVerifyResult<TPayload>> {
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
}