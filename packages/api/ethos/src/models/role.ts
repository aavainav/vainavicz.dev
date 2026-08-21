import { IAdditionalInfo } from "./additional-info";
import { IAgency } from "./agency";
import { IUser } from "./user";

/** Defines the role model. */
export interface IRole {
    readonly id: number;
    readonly additionalInfo: IAdditionalInfo;
    readonly agencyOris: Array<string>;
    readonly allAgencies: boolean;
    readonly availableAgencies: Array<IAgency>;
    readonly description: string;
    readonly disabled: boolean;
    readonly effectiveDate?: string;
    readonly expirationDate?: string;
    readonly name: string;
    // TODO: add permission types?
    readonly permissions: Array<any>;
    readonly userCount: number;
    readonly users: Array<IUser>;
}