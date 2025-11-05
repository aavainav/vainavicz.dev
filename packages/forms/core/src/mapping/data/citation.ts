import { TFormType } from "../../models/form";
import { AdditionalProperties } from "./additional-properties";

interface IViolation {
    readonly violationId: string;
    readonly ticketNumber: string;
    readonly code: string;
    readonly description: string;
    additionalProperties?: AdditionalProperties;
}

/**
 * Represents a common data model to map citation data.
 * 
 * @interface ICitation
 */
export interface ICitation {
    readonly id: string;
    readonly name: string;
    readonly version: string;
    readonly type: TFormType;
    readonly agencyOri: string;
    readonly agencyName: string;
    readonly issuedDate: string;
    readonly issuedTime: string;
    readonly violatorFirstName: string;
    readonly violatorLastName: string;
    readonly violatorMiddleName?: string;
    readonly violatorDateOfBirth: string;
    readonly violatorAge: number;
    readonly violatorGender: string;
    readonly violatorStreet: string;
    readonly violatorCity: string;
    readonly violatorState: string;
    readonly violatorZip: string;
    readonly ownerFirstName?: string;
    readonly ownerLastName?: string;
    readonly ownerMiddleName?: string;
    readonly ownerStreet?: string;
    readonly ownerCity?: string;
    readonly ownerState?: string;
    readonly ownerZip?: string;
    readonly vehicleMake?: string;
    readonly vehicleModel?: string;
    readonly vehicleYear?: number;
    readonly vehicleColor?: string;
    readonly violations: IViolation[];
    additionalProperties?: AdditionalProperties;
}