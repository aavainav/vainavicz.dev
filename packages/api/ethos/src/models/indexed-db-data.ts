import { IEthosFlatRequest } from "./request";
import { IEthosResponse } from "./response";

export interface IIndexedDbData {
    readonly userId: number;
    readonly serializedData: string;
    readonly created: string;
    readonly pendingUploadsCount?: number;
    readonly typeOfData: string;
    readonly deviceInformation: string;
    readonly installationId: string;
}

/** Defines the get indexed db data request model. */
export type IGetIndexedDbDataRequest = IEthosFlatRequest<IGetIndexedDbDataRequestPayload>;

/** Defines the get indexed db data request payload model. */
export interface IGetIndexedDbDataRequestPayload {
    readonly userIdQuery: number;
}

/** Defines the get indexed db data response model. */
export type IGetIndexedDbDataResponse = IEthosFlatRequest<IGetIndexedDbDataResponsePayload>;

/** Defines the get indexed db data response payload model. */
export interface IGetIndexedDbDataResponsePayload extends Pick<IEthosResponse<any>, "status" | "errors"> {
    readonly indexedDbData: Array<IIndexedDbData>;
}