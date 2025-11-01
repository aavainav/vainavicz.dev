import { TFormType } from "../../models/form";

interface IViolation {
    readonly violationId: string;
    readonly ticketNumber: string;
    readonly code: string;
    readonly description: string;
    [key: string]: any;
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
    readonly violations: IViolation[];
    [key: string]: any;
}