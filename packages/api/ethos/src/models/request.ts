/** Defines the Ethos API request where the payload is flattened and not set under the payload property. */
export type IEthosFlatRequest<TPayload> = Pick<IEthosRequest<any>, "userId" | "agencyOri" | "clientVersion"> & TPayload;

export interface IEthosRequest<TPayload> {
    /** The userid of the account accessing ethos. */
    readonly userId: number;
    /** The application id for the user. */
    readonly applicationId: number;
    /** The agency ori the user is associated with. */
    readonly agencyOri: string;
    /** The client version. */
    readonly clientVersion?: string;
    /** The payload for the request. */
    readonly payload?: TPayload;
}