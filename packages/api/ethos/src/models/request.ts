export interface IEthosRequest<TPayload> {
    /** The userid of the account accessing ethos. */
    readonly userId: number;
    /** The application id for the user. */
    readonly applicationId: number;
    /** The agency ori the user is associated with. */
    readonly agencyori: string;
    /** The client version. */
    readonly clientVersion?: string;
    /** The payload for the request. */
    readonly payload?: TPayload;
}