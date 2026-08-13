import { IAdditionalInfo } from "./additional-info";
import { IEthosResponse } from "./response";

/** Defines the model of an agency. */
export interface IAgency {
    readonly additionalInfo: IAdditionalInfo;
    readonly address1: string;
    readonly address2: string;
    readonly applicationId: number;
    readonly city: string;
    readonly name: string;
    readonly ori: string;
    readonly state: string;
    readonly userCount: number;
    readonly zip: string;
}

/** Defines the get agencies response model. */
export interface IGetAgenciesResponse extends IEthosResponse<any> {
    readonly agencies: Array<Pick<IAgency, "name" | "ori">>;
}