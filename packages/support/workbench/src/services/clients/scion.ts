import { IExtractResponse } from "@api/scion";
import { createService, Transient } from "@shrub/core";

export const IScionClientService = createService<IScionClientService>("workbench-scion-client-service");

export interface IScionClientService {
    /** Extract/search for a ticket in the SCION system. */
    extract: (masterRecordNumber: string) => Promise<IExtractResult>;
}

export interface IExtractResult {
    readonly success: boolean;
    // TODO: transform into a common data object.
    readonly result?: IExtractResponse;
    readonly error?: string;
}

@Transient
export class ScionClientService implements IScionClientService {
    constructor(
       // @IScionRemoteGatewayClient private readonly clientService: IScionRemoteGatewayClient
    ) {
    }

    async extract(masterRecordNumber: string): Promise<IExtractResult> {
        // TODO: handle attachments
        //const response = await this.clientService.extract({ masterRecordNumber: masterRecordNumber, excludeAttachments: true });

        /* if (response.errors) {
            return { success: false, error: response.errors.masterRecordNumber.join() };
        } */

        return { success: true, result: {
            ori: "",
            ticketNumber: "",
            masterRecordNumber: "",
            isPaper: false,
            originatingSystemTicketId: "",
            agencyCity: "",
            violationDateTime: "",
            agencyTrackingNumber: "",
            incidentNumber: "",
            isVoided: false,
            voidedDescription: "",
            notes: "",
            routeCategory: "",
            locationDescription: "",
            county: "",
            latitude: 0,
            longitude: 0,
            city: "",
            violatorFirstName: "",
            violatorMiddleName: "",
            violatorLastName: "",
            violatorSuffix: "",
            violatorAddressLine1: "",
            violatorAddressLine2: "",
            violatorCity: "",
            violatorState: "",
            violatorZipCode: "",
            driversLicenseNumber: "",
            driversLicenseState: "",
            driversLicenseClass: "",
            driversLicenseIsCdl: "",
            violatorRace: "",
            violatorSex: "",
            violatorDateOfBirth: "",
            violatorHeightInInches: 0,
            violatorWeightInPounds: 0,
            violatorHairColor: "",
            violatorEyeColor: "",
            vehicleType: [],
            vehicleLicenseState: "",
            vehicleLicenseNumber: "",
            vehicleMake: "",
            vehicleModel: "",
            vehicleYear: 0,
            vehicleVin: "",
            vehicleOwnerFirstName: "",
            vehicleOwnerMiddleName: "",
            vehicleOwnerLastName: "",
            vehicleOwnerSuffix: "",
            vehicleOwnerAddressLine1: "",
            vehicleOwnerAddressLine2: "",
            vehicleOwnerCity: "",
            vehicleOwnerState: "",
            vehicleOwnerZipCode: "",
            wasVehicleSearched: false,
            isCourtAppearanceRequired: false,
            sectionNumber: "",
            violationDescription: "",
            recordedSpeed: 0,
            speedLimit: 0,
            violationScPoints: 0,
            violationBloodAlcoholLevel: 0,
            refusedTesting: false,
            bailDeposited: ""
        } };
    }
}