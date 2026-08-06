/** Defines the request model for extracting/searching for a ticket from the SCION api. */
export interface IExtractRequest {
    /** The master record number for the report being searched for. */
    readonly masterRecordNumber: string;
    /** An flag to denote if the response should exclude attachments. */
    readonly excludeAttachments: boolean;
}

/** Defines the response model for errors returned from calling the SCION extract api. */
export interface IExtractResponseErrors {
    readonly masterRecordNumber: Array<string>;
}

/** Defines the response model for extracting/searching for a ticket from the SCION api. */
export interface IExtractResponse {
    readonly ori: string;
    readonly ticketNumber: string;
    readonly masterRecordNumber: string;
    readonly isPaper: boolean;
    readonly originatingSystemTicketId: string;
    readonly agencyCity: string;
    readonly violationDateTime: string;
    readonly agencyTrackingNumber: string;
    readonly incidentNumber: string;
    readonly isVoided: boolean;
    readonly voidedDescription: string;
    readonly notes: string;
    readonly routeCategory: string;
    readonly locationDescription: string;
    readonly county: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly city: string;
    readonly violatorFirstName: string;
    readonly violatorMiddleName: string;
    readonly violatorLastName: string;
    readonly violatorSuffix: string;
    readonly violatorAddressLine1: string;
    readonly violatorAddressLine2: string;
    readonly violatorCity: string;
    readonly violatorState: string;
    readonly violatorZipCode: string;
    readonly driversLicenseNumber: string;
    readonly driversLicenseState: string;
    readonly driversLicenseClass: string;
    readonly driversLicenseIsCdl: string;
    readonly violatorRace: string;
    readonly violatorSex: string;
    readonly violatorDateOfBirth: string;
    readonly violatorHeightInInches: number;
    readonly violatorWeightInPounds: number;
    readonly violatorHairColor: string;
    readonly violatorEyeColor: string;
    readonly vehicleType: Array<string>;
    readonly vehicleLicenseState: string;
    readonly vehicleLicenseNumber: string;
    readonly vehicleMake: string;
    readonly vehicleModel: string;
    readonly vehicleYear: number;
    readonly vehicleVin: string;
    readonly vehicleOwnerFirstName: string;
    readonly vehicleOwnerMiddleName: string;
    readonly vehicleOwnerLastName: string;
    readonly vehicleOwnerSuffix: string;
    readonly vehicleOwnerAddressLine1: string;
    readonly vehicleOwnerAddressLine2: string;
    readonly vehicleOwnerCity: string;
    readonly vehicleOwnerState: string;
    readonly vehicleOwnerZipCode: string;
    readonly wasVehicleSearched: boolean;
    readonly isCourtAppearanceRequired: boolean;
    readonly sectionNumber: string;
    readonly violationDescription: string;
    readonly recordedSpeed: number;
    readonly speedLimit: number;
    readonly violationScPoints: number;
    readonly violationBloodAlcoholLevel: number;
    readonly refusedTesting: boolean;
    readonly bailDeposited: string;

    /** If an unsuccessful response, return the type. */
    readonly type?: string;
    /** If an unsuccessful response, return the title. */
    readonly title?: string;
    /** If an unsuccessful response, return the status. */
    readonly status?: number;
    /** If an unsuccessful response, return any errors. */
    readonly errors?: IExtractResponseErrors;
    /** If an unsuccessful response, return the trace id. */
    readonly traceId?: string;
}