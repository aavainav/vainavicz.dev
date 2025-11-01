import { TFormType } from "../../models/form";

interface IPassenger {
    readonly passengerId: string;
    readonly firstName: string;
    readonly lastName: string;
    readonly middleName?: string;
    readonly age?: number;
    readonly gender?: string;
    [key: string]: any;
}

interface IUnit {
    readonly unitId: string;
    readonly unitType: string;
    readonly driverFirstName: string;
    readonly driverLastName: string;
    readonly driverMiddleName?: string;
    readonly driverLicenseNumber?: string;
    readonly driverLicenseState?: string;
    readonly driverLicenseClass?: string;
    readonly driverDateOfBirth?: string;
    readonly driverAge?: number;
    readonly driverGender?: string;
    readonly passengers: IPassenger[];
    [key: string]: any;
}

interface IWitness {
    readonly witnessId: string;
    readonly firstName: string;
    readonly lastName: string;
    readonly middleName?: string;
    readonly age?: number;
    readonly gender?: string;
    [key: string]: any;
}

/**
 * Represents a common data model to map crash data.
 * 
 * @interface ICrash
 */
export interface ICrash {
    readonly id: string;
    readonly name: string;
    readonly version: string;
    readonly type: TFormType;
    readonly agencyOri: string;
    readonly agencyName: string;
    readonly crashDate: string;
    readonly crashTime: string;
    readonly locationStreet: string;
    readonly locationCity: string;
    readonly locationState: string;
    readonly locationZip: string;
    readonly latitude?: number;
    readonly longitude?: number;
    readonly intersectingStreet?: string;
    readonly weatherCondition?: string;
    readonly lightCondition?: string;
    readonly roadCondition?: string;
    readonly crashSeverity?: string;
    readonly workZoneRelated: boolean;
    readonly units: IUnit[];
    readonly witnesses: IWitness[];
    // TODO: Enforce stricter typing for additional properties
    [key: string]: any;
}