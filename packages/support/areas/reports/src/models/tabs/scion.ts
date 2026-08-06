import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IScionTab {
    readonly id: string;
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
}

export interface ICreateScionOptions {
    id?: string;
    ori?: string;
    ticketNumber?: string;
    masterRecordNumber?: string;
    isPaper?: boolean;
    originatingSystemTicketId?: string;
    agencyCity?: string;
    violationDateTime?: string;
    agencyTrackingNumber?: string;
    incidentNumber?: string;
    isVoided?: boolean;
    voidedDescription?: string;
    notes?: string;
    routeCategory?: string;
    locationDescription?: string;
    county?: string;
    latitude?: number;
    longitude?: number;
    city?: string;
    violatorFirstName?: string;
    violatorMiddleName?: string;
    violatorLastName?: string;
    violatorSuffix?: string;
    violatorAddressLine1?: string;
    violatorAddressLine2?: string;
    violatorCity?: string;
    violatorState?: string;
    violatorZipCode?: string;
    driversLicenseNumber?: string;
    driversLicenseState?: string;
    driversLicenseClass?: string;
    driversLicenseIsCdl?: string;
    violatorRace?: string;
    violatorSex?: string;
    violatorDateOfBirth?: string;
    violatorHeightInInches?: number;
    violatorWeightInPounds?: number;
    violatorHairColor?: string;
    violatorEyeColor?: string;
    vehicleType?: Array<string>;
    vehicleLicenseState?: string;
    vehicleLicenseNumber?: string;
    vehicleMake?: string;
    vehicleModel?: string;
    vehicleYear?: number;
    vehicleVin?: string;
    vehicleOwnerFirstName?: string;
    vehicleOwnerMiddleName?: string;
    vehicleOwnerLastName?: string;
    vehicleOwnerSuffix?: string;
    vehicleOwnerAddressLine1?: string;
    vehicleOwnerAddressLine2?: string;
    vehicleOwnerCity?: string;
    vehicleOwnerState?: string;
    vehicleOwnerZipCode?: string;
    wasVehicleSearched?: boolean;
    isCourtAppearanceRequired?: boolean;
    sectionNumber?: string;
    violationDescription?: string;
    recordedSpeed?: number;
    speedLimit?: number;
    violationScPoints?: number;
    violationBloodAlcoholLevel?: number;
    refusedTesting?: boolean;
    bailDeposited?: string;
}

export interface IScionTabModel extends IModel<IScionTab>, IScionTab {
    getSnapshot(): IScionTab;
}

export class ScionTabModel extends Model<IScionTab> implements IScionTabModel {
    public ori: string;
    public ticketNumber: string;
    public masterRecordNumber: string;
    public isPaper: boolean;
    public originatingSystemTicketId: string;
    public agencyCity: string;
    public violationDateTime: string;
    public agencyTrackingNumber: string;
    public incidentNumber: string;
    public isVoided: boolean;
    public voidedDescription: string;
    public notes: string;
    public routeCategory: string;
    public locationDescription: string;
    public county: string;
    public latitude: number;
    public longitude: number;
    public city: string;
    public violatorFirstName: string;
    public violatorMiddleName: string;
    public violatorLastName: string;
    public violatorSuffix: string;
    public violatorAddressLine1: string;
    public violatorAddressLine2: string;
    public violatorCity: string;
    public violatorState: string;
    public violatorZipCode: string;
    public driversLicenseNumber: string;
    public driversLicenseState: string;
    public driversLicenseClass: string;
    public driversLicenseIsCdl: string;
    public violatorRace: string;
    public violatorSex: string;
    public violatorDateOfBirth: string;
    public violatorHeightInInches: number;
    public violatorWeightInPounds: number;
    public violatorHairColor: string;
    public violatorEyeColor: string;
    public vehicleType: Array<string>;
    public vehicleLicenseState: string;
    public vehicleLicenseNumber: string;
    public vehicleMake: string;
    public vehicleModel: string;
    public vehicleYear: number;
    public vehicleVin: string;
    public vehicleOwnerFirstName: string;
    public vehicleOwnerMiddleName: string;
    public vehicleOwnerLastName: string;
    public vehicleOwnerSuffix: string;
    public vehicleOwnerAddressLine1: string;
    public vehicleOwnerAddressLine2: string;
    public vehicleOwnerCity: string;
    public vehicleOwnerState: string;
    public vehicleOwnerZipCode: string;
    public wasVehicleSearched: boolean;
    public isCourtAppearanceRequired: boolean;
    public sectionNumber: string;
    public violationDescription: string;
    public recordedSpeed: number;
    public speedLimit: number;
    public violationScPoints: number;
    public violationBloodAlcoholLevel: number;
    public refusedTesting: boolean;
    public bailDeposited: string;

    constructor(options: ICreateScionOptions) {
        super(options.id);

        this.ori = options.ori ?? "";
        this.ticketNumber = options.ticketNumber ?? "";
        this.masterRecordNumber = options.masterRecordNumber ?? "";
        this.isPaper = options.isPaper ?? false;
        this.originatingSystemTicketId = options.originatingSystemTicketId ?? "";
        this.agencyCity = options.agencyCity ?? "";
        this.violationDateTime = options.violationDateTime ?? "";
        this.agencyTrackingNumber = options.agencyTrackingNumber ?? "";
        this.incidentNumber = options.incidentNumber ?? "";
        this.isVoided = options.isVoided ?? false;
        this.voidedDescription = options.voidedDescription ?? "";
        this.notes = options.notes ?? "";
        this.routeCategory = options.routeCategory ?? "";
        this.locationDescription = options.locationDescription ?? "";
        this.county = options.county ?? "";
        this.latitude = options.latitude ?? 0;
        this.longitude = options.longitude ?? 0;
        this.city = options.city ?? "";
        this.violatorFirstName = options.violatorFirstName ?? "";
        this.violatorMiddleName = options.violatorMiddleName ?? "";
        this.violatorLastName = options.violatorLastName ?? "";
        this.violatorSuffix = options.violatorSuffix ?? "";
        this.violatorAddressLine1 = options.violatorAddressLine1 ?? "";
        this.violatorAddressLine2 = options.violatorAddressLine2 ?? "";
        this.violatorCity = options.violatorCity ?? "";
        this.violatorState = options.violatorState ?? "";
        this.violatorZipCode = options.violatorZipCode ?? "";
        this.driversLicenseNumber = options.driversLicenseNumber ?? "";
        this.driversLicenseState = options.driversLicenseState ?? "";
        this.driversLicenseClass = options.driversLicenseClass ?? "";
        this.driversLicenseIsCdl = options.driversLicenseIsCdl ?? "";
        this.violatorRace = options.violatorRace ?? "";
        this.violatorSex = options.violatorSex ?? "";
        this.violatorDateOfBirth = options.violatorDateOfBirth ?? "";
        this.violatorHeightInInches = options.violatorHeightInInches ?? 0;
        this.violatorWeightInPounds = options.violatorWeightInPounds ?? 0;
        this.violatorHairColor = options.violatorHairColor ?? "";
        this.violatorEyeColor = options.violatorEyeColor ?? "";
        this.vehicleType = options.vehicleType ?? [];
        this.vehicleLicenseState = options.vehicleLicenseState ?? "";
        this.vehicleLicenseNumber = options.vehicleLicenseNumber ?? "";
        this.vehicleMake = options.vehicleMake ?? "";
        this.vehicleModel = options.vehicleModel ?? "";
        this.vehicleYear = options.vehicleYear ?? 0;
        this.vehicleVin = options.vehicleVin ?? "";
        this.vehicleOwnerFirstName = options.vehicleOwnerFirstName ?? "";
        this.vehicleOwnerMiddleName = options.vehicleOwnerMiddleName ?? "";
        this.vehicleOwnerLastName = options.vehicleOwnerLastName ?? "";
        this.vehicleOwnerSuffix = options.vehicleOwnerSuffix ?? "";
        this.vehicleOwnerAddressLine1 = options.vehicleOwnerAddressLine1 ?? "";
        this.vehicleOwnerAddressLine2 = options.vehicleOwnerAddressLine2 ?? "";
        this.vehicleOwnerCity = options.vehicleOwnerCity ?? "";
        this.vehicleOwnerState = options.vehicleOwnerState ?? "";
        this.vehicleOwnerZipCode = options.vehicleOwnerZipCode ?? "";
        this.wasVehicleSearched = options.wasVehicleSearched ?? false;
        this.isCourtAppearanceRequired = options.isCourtAppearanceRequired ?? false;
        this.sectionNumber = options.sectionNumber ?? "";
        this.violationDescription = options.violationDescription ?? "";
        this.recordedSpeed = options.recordedSpeed ?? 0;
        this.speedLimit = options.speedLimit ?? 0;
        this.violationScPoints = options.violationScPoints ?? 0;
        this.violationBloodAlcoholLevel = options.violationBloodAlcoholLevel ?? 0;
        this.refusedTesting = options.refusedTesting ?? false;
        this.bailDeposited = options.bailDeposited ?? "";
    }

    public getSnapshot(): IScionTab {
        return {
            id: this.id,
            ori: this.ori,
            ticketNumber: this.ticketNumber,
            masterRecordNumber: this.masterRecordNumber,
            isPaper: this.isPaper,
            originatingSystemTicketId: this.originatingSystemTicketId,
            agencyCity: this.agencyCity,
            violationDateTime: this.violationDateTime,
            agencyTrackingNumber: this.agencyTrackingNumber,
            incidentNumber: this.incidentNumber,
            isVoided: this.isVoided,
            voidedDescription: this.voidedDescription,
            notes: this.notes,
            routeCategory: this.routeCategory,
            locationDescription: this.locationDescription,
            county: this.county,
            latitude: this.latitude,
            longitude: this.longitude,
            city: this.city,
            violatorFirstName: this.violatorFirstName,
            violatorMiddleName: this.violatorMiddleName,
            violatorLastName: this.violatorLastName,
            violatorSuffix: this.violatorSuffix,
            violatorAddressLine1: this.violatorAddressLine1,
            violatorAddressLine2: this.violatorAddressLine2,
            violatorCity: this.violatorCity,
            violatorState: this.violatorState,
            violatorZipCode: this.violatorZipCode,
            driversLicenseNumber: this.driversLicenseNumber,
            driversLicenseState: this.driversLicenseState,
            driversLicenseClass: this.driversLicenseClass,
            driversLicenseIsCdl: this.driversLicenseIsCdl,
            violatorRace: this.violatorRace,
            violatorSex: this.violatorSex,
            violatorDateOfBirth: this.violatorDateOfBirth,
            violatorHeightInInches: this.violatorHeightInInches,
            violatorWeightInPounds: this.violatorWeightInPounds,
            violatorHairColor: this.violatorHairColor,
            violatorEyeColor: this.violatorEyeColor,
            vehicleType: this.vehicleType,
            vehicleLicenseState: this.vehicleLicenseState,
            vehicleLicenseNumber: this.vehicleLicenseNumber,
            vehicleMake: this.vehicleMake,
            vehicleModel: this.vehicleModel,
            vehicleYear: this.vehicleYear,
            vehicleVin: this.vehicleVin,
            vehicleOwnerFirstName: this.vehicleOwnerFirstName,
            vehicleOwnerMiddleName: this.vehicleOwnerMiddleName,
            vehicleOwnerLastName: this.vehicleOwnerLastName,
            vehicleOwnerSuffix: this.vehicleOwnerSuffix,
            vehicleOwnerAddressLine1: this.vehicleOwnerAddressLine1,
            vehicleOwnerAddressLine2: this.vehicleOwnerAddressLine2,
            vehicleOwnerCity: this.vehicleOwnerCity,
            vehicleOwnerState: this.vehicleOwnerState,
            vehicleOwnerZipCode: this.vehicleOwnerZipCode,
            wasVehicleSearched: this.wasVehicleSearched,
            isCourtAppearanceRequired: this.isCourtAppearanceRequired,
            sectionNumber: this.sectionNumber,
            violationDescription: this.violationDescription,
            recordedSpeed: this.recordedSpeed,
            speedLimit: this.speedLimit,
            violationScPoints: this.violationScPoints,
            violationBloodAlcoholLevel: this.violationBloodAlcoholLevel,
            refusedTesting: this.refusedTesting,
            bailDeposited: this.bailDeposited
        };
    }

    /** A factory function to create a new instance of the Scion tab model. */
    static create(options?: ICreateScionOptions): ScionTabModel {
        return new ScionTabModel({
            id: options?.id ?? crypto.randomUUID(),
            ori: options?.ori,
            ticketNumber: options?.ticketNumber,
            masterRecordNumber: options?.masterRecordNumber,
            isPaper: options?.isPaper,
            originatingSystemTicketId: options?.originatingSystemTicketId,
            agencyCity: options?.agencyCity,
            violationDateTime: options?.violationDateTime,
            agencyTrackingNumber: options?.agencyTrackingNumber,
            incidentNumber: options?.incidentNumber,
            isVoided: options?.isVoided,
            voidedDescription: options?.voidedDescription,
            notes: options?.notes,
            routeCategory: options?.routeCategory,
            locationDescription: options?.locationDescription,
            county: options?.county,
            latitude: options?.latitude,
            longitude: options?.longitude,
            city: options?.city,
            violatorFirstName: options?.violatorFirstName,
            violatorMiddleName: options?.violatorMiddleName,
            violatorLastName: options?.violatorLastName,
            violatorSuffix: options?.violatorSuffix,
            violatorAddressLine1: options?.violatorAddressLine1,
            violatorAddressLine2: options?.violatorAddressLine2,
            violatorCity: options?.violatorCity,
            violatorState: options?.violatorState,
            violatorZipCode: options?.violatorZipCode,
            driversLicenseNumber: options?.driversLicenseNumber,
            driversLicenseState: options?.driversLicenseState,
            driversLicenseClass: options?.driversLicenseClass,
            driversLicenseIsCdl: options?.driversLicenseIsCdl,
            violatorRace: options?.violatorRace,
            violatorSex: options?.violatorSex,
            violatorDateOfBirth: options?.violatorDateOfBirth,
            violatorHeightInInches: options?.violatorHeightInInches,
            violatorWeightInPounds: options?.violatorWeightInPounds,
            violatorHairColor: options?.violatorHairColor,
            violatorEyeColor: options?.violatorEyeColor,
            vehicleType: options?.vehicleType,
            vehicleLicenseState: options?.vehicleLicenseState,
            vehicleLicenseNumber: options?.vehicleLicenseNumber,
            vehicleMake: options?.vehicleMake,
            vehicleModel: options?.vehicleModel,
            vehicleYear: options?.vehicleYear,
            vehicleVin: options?.vehicleVin,
            vehicleOwnerFirstName: options?.vehicleOwnerFirstName,
            vehicleOwnerMiddleName: options?.vehicleOwnerMiddleName,
            vehicleOwnerLastName: options?.vehicleOwnerLastName,
            vehicleOwnerSuffix: options?.vehicleOwnerSuffix,
            vehicleOwnerAddressLine1: options?.vehicleOwnerAddressLine1,
            vehicleOwnerAddressLine2: options?.vehicleOwnerAddressLine2,
            vehicleOwnerCity: options?.vehicleOwnerCity,
            vehicleOwnerState: options?.vehicleOwnerState,
            vehicleOwnerZipCode: options?.vehicleOwnerZipCode,
            wasVehicleSearched: options?.wasVehicleSearched,
            isCourtAppearanceRequired: options?.isCourtAppearanceRequired,
            sectionNumber: options?.sectionNumber,
            violationDescription: options?.violationDescription,
            recordedSpeed: options?.recordedSpeed,
            speedLimit: options?.speedLimit,
            violationScPoints: options?.violationScPoints,
            violationBloodAlcoholLevel: options?.violationBloodAlcoholLevel,
            refusedTesting: options?.refusedTesting,
            bailDeposited: options?.bailDeposited
        });
    }

    protected getValidation(): IModelValidation<IScionTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}
