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

export interface IGetIndexedDbDataRequest {
    readonly userIdQuery: number;
}

/** 
 * Defines the get indexed db data response model.
 * 
 * This response doesn't set the result in the payload field like other ethos responses, so we will
 * pick the `status` and `errors` fields from `IEthosResponse` and just return this interface.
 */
export interface IGetIndexedDbDataResponse extends Pick<IEthosResponse<any>, "status" | "errors"> {
    readonly indexedDbData: Array<IIndexedDbData>;
}