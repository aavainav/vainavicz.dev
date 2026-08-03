/** Defines the base request for making SCUTTIES api calls. Note: SCUTTIES calls go through ethos so this model will look like the ethos model. */
export interface IScuttiesRequest<TPayload> {
    readonly userId: number;
    readonly applicationId: number;
    readonly agencyori: string;
    readonly clientVersion?: string;
    readonly payload: TPayload;
}