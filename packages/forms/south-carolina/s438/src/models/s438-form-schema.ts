import {
    BooleanFieldModel,
    FieldDefinition, 
    FormDefinition,
    NumberFieldModel,
    PageDefinition, 
    SectionDefinition,
    StringFieldModel
} from "@forms/core";
import { S438FormModel } from "./s438-form";
import { FrontPageModel } from "./front-page/front-page";
import { NoticePageModel } from "./notice-page/notice-page";
import { HeaderSectionModel } from "./front-page/header-section";
import { ViolatorSectionModel } from "./front-page/violator-section";
import { VehicleSectionModel } from "./front-page/vehicle-section";
import { OwnerSectionModel } from "./front-page/owner-section";
import { CourtSectionModel } from "./front-page/court-section";
import { ViolationSectionModel } from "./front-page/violation-section";
import { ViolationLocationSectionModel } from "./front-page/violation-location-section";
import { ArrestingOfficerSectionModel } from "./front-page/arresting-officer-section";
import { FooterSectionModel } from "./front-page/footer-section";

export interface IS438FormSchema {
    readonly name: string;

    readonly frontPage: PageDefinition<FrontPageModel>;
    readonly headerSection: SectionDefinition<HeaderSectionModel>;
    readonly violatorSection: SectionDefinition<ViolatorSectionModel>;
    readonly violatorFirstNameField: FieldDefinition<StringFieldModel>;
    readonly violatorMiddleNameField: FieldDefinition<StringFieldModel>;
    readonly violatorLastNameField: FieldDefinition<StringFieldModel>;
    readonly violatorStreetAddressField: FieldDefinition<StringFieldModel>;
    readonly violatorCityField: FieldDefinition<StringFieldModel>;
    readonly violatorStateField: FieldDefinition<StringFieldModel>;
    readonly violatorZipCodeField: FieldDefinition<NumberFieldModel>;
    readonly violatorDriverLicenseStateField: FieldDefinition<StringFieldModel>;
    readonly violatorDriverLicenseNumberField: FieldDefinition<StringFieldModel>;
    readonly violatorDriverLicenseClassField: FieldDefinition<StringFieldModel>;
    readonly violatorCommercialDriverLicenseYesField: FieldDefinition<BooleanFieldModel>;
    readonly violatorCommercialDriverLicenseNoField: FieldDefinition<BooleanFieldModel>;
    readonly violatorRaceField: FieldDefinition<StringFieldModel>;
    readonly violatorSexField: FieldDefinition<StringFieldModel>;
    readonly violatorDateOfBirthField: FieldDefinition<StringFieldModel>;
    readonly violatorHeightField: FieldDefinition<StringFieldModel>;
    readonly violatorWeightField: FieldDefinition<NumberFieldModel>;
    readonly violatorHairColorField: FieldDefinition<StringFieldModel>;
    readonly violatorEyeColorField: FieldDefinition<StringFieldModel>;

    readonly vehicleSection: SectionDefinition<VehicleSectionModel>;
    readonly vehicleLicenseNumberField: FieldDefinition<StringFieldModel>;
    readonly vehicleLicenseStateField: FieldDefinition<StringFieldModel>;
    readonly vehicleMakeField: FieldDefinition<StringFieldModel>;
    readonly vehicleYearField: FieldDefinition<NumberFieldModel>;
    readonly vehicleAutoField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleBicycleField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleCombinationField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleCommercialVehicleField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleHazardousMaterialsField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleMopedField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleMotorcycleField: FieldDefinition<BooleanFieldModel>;
    readonly vehiclePedestrianField: FieldDefinition<BooleanFieldModel>;
    readonly vehicleOtherField: FieldDefinition<BooleanFieldModel>;

    readonly ownerSection: SectionDefinition<OwnerSectionModel>;
    readonly ownerFirstNameField: FieldDefinition<StringFieldModel>;
    readonly ownerMiddleNameField: FieldDefinition<StringFieldModel>;
    readonly ownerLastNameField: FieldDefinition<StringFieldModel>;
    readonly ownerStreetAddressField: FieldDefinition<StringFieldModel>;
    readonly ownerCityField: FieldDefinition<StringFieldModel>;
    readonly ownerStateField: FieldDefinition<StringFieldModel>;
    readonly ownerZipCodeField: FieldDefinition<NumberFieldModel>;

    readonly courtSection: SectionDefinition<CourtSectionModel>;
    readonly courtNameField: FieldDefinition<StringFieldModel>;
    readonly courtStreetAddressField: FieldDefinition<StringFieldModel>;
    readonly courtDateOfTrialField: FieldDefinition<StringFieldModel>;
    readonly courtTimeOfTrialField: FieldDefinition<StringFieldModel>;
    readonly courtCityField: FieldDefinition<StringFieldModel>;
    readonly courtStateField: FieldDefinition<StringFieldModel>;
    readonly courtZipCodeField: FieldDefinition<NumberFieldModel>;

    readonly violationSection: SectionDefinition<ViolationSectionModel>;
    readonly violationSectionNumberField: FieldDefinition<StringFieldModel>;
    readonly violationDescriptionField: FieldDefinition<StringFieldModel>;
    readonly violationCourtAppearanceRequiredYesField: FieldDefinition<BooleanFieldModel>;
    readonly violationCourtAppearanceRequiredNoField: FieldDefinition<BooleanFieldModel>;
    readonly violationDateOfViolationField: FieldDefinition<StringFieldModel>;
    readonly violationTimeOfViolationField: FieldDefinition<StringFieldModel>;
    readonly violationScPointsField: FieldDefinition<NumberFieldModel>;
    readonly violationBloodAlcoholLevelField: FieldDefinition<StringFieldModel>;

    readonly violationLocationSection: SectionDefinition<ViolationLocationSectionModel>;
    readonly violationLocationField: FieldDefinition<StringFieldModel>;
    readonly violationLocationCountyField: FieldDefinition<StringFieldModel>;
    readonly violationLocationLatitudeField: FieldDefinition<StringFieldModel>;
    readonly violationLocationLongitudeField: FieldDefinition<StringFieldModel>;
    readonly violationLocationCityField: FieldDefinition<StringFieldModel>;

    readonly arrestingOfficerSection: SectionDefinition<ArrestingOfficerSectionModel>;
    readonly arrestingOfficerNameField: FieldDefinition<StringFieldModel>;
    readonly arrestingOfficerRankField: FieldDefinition<StringFieldModel>;
    readonly arrestingOfficerSccjaOfficerNumberField: FieldDefinition<StringFieldModel>;
    readonly arrestingOfficerBailDepositedField: FieldDefinition<StringFieldModel>;
    readonly arrestingOfficerDateOfArrestField: FieldDefinition<StringFieldModel>;
    readonly arrestingOfficerBondAmountRequestedField: FieldDefinition<StringFieldModel>;

    readonly footerSection: SectionDefinition<FooterSectionModel>;
    readonly footerTicketNumberField: FieldDefinition<StringFieldModel>;

    readonly noticePage: PageDefinition<NoticePageModel>;
}

/**
 * Represents the schema definition for the S438 form.
 * This class defines the structure of the form, including its pages, sections, and fields.
 * 
 * @implements {IS438FormSchema} - The interface that this class implements.
 */
export class S438FormSchema implements IS438FormSchema {
    readonly name: string = "s438-form-schema";

    readonly formDefinition: FormDefinition<S438FormModel> = new FormDefinition<S438FormModel>("s438-form", S438FormModel);

    readonly frontPage: PageDefinition<FrontPageModel> = new PageDefinition<FrontPageModel>("front-page", this.formDefinition, FrontPageModel);

    readonly headerSection: SectionDefinition<HeaderSectionModel> = new SectionDefinition<HeaderSectionModel>("header-section", this.frontPage, HeaderSectionModel);
    readonly violatorSection: SectionDefinition<ViolatorSectionModel> = new SectionDefinition<ViolatorSectionModel>("violator-section", this.frontPage, ViolatorSectionModel);
    readonly violatorFirstNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-first-name", "First Name", this.violatorSection, StringFieldModel);
    readonly violatorMiddleNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-middle-name", "Middle Name", this.violatorSection, StringFieldModel);
    readonly violatorLastNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-last-name", "Last Name", this.violatorSection, StringFieldModel);
    readonly violatorStreetAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-street-address", "Street Address", this.violatorSection, StringFieldModel);
    readonly violatorCityField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-city", "City", this.violatorSection, StringFieldModel);
    readonly violatorStateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-state", "State", this.violatorSection, StringFieldModel);
    readonly violatorZipCodeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("violator-zip-code", "Zip Code", this.violatorSection, NumberFieldModel);
    readonly violatorDriverLicenseStateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-driver-license-state", "Driver License State", this.violatorSection, StringFieldModel);
    readonly violatorDriverLicenseNumberField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-driver-license-number", "Driver License Number", this.violatorSection, StringFieldModel);
    readonly violatorDriverLicenseClassField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-driver-license-class", "Driver License Class", this.violatorSection, StringFieldModel);
    readonly violatorCommercialDriverLicenseYesField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("violator-commercial-driver-license-yes", "Commercial Driver License (Yes)", this.violatorSection, BooleanFieldModel);
    readonly violatorCommercialDriverLicenseNoField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("violator-commercial-driver-license-no", "Commercial Driver License (No)", this.violatorSection, BooleanFieldModel);
    readonly violatorRaceField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-race", "Race", this.violatorSection, StringFieldModel);
    readonly violatorSexField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-sex", "Sex", this.violatorSection, StringFieldModel);
    readonly violatorDateOfBirthField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-date-of-birth", "Date of Birth", this.violatorSection, StringFieldModel);
    readonly violatorHeightField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-height", "Height", this.violatorSection, StringFieldModel);
    readonly violatorWeightField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("violator-weight", "Weight", this.violatorSection, NumberFieldModel);
    readonly violatorHairColorField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-hair-color", "Hair Color", this.violatorSection, StringFieldModel);
    readonly violatorEyeColorField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violator-eye-color", "Eye Color", this.violatorSection, StringFieldModel);

    readonly vehicleSection: SectionDefinition<VehicleSectionModel> = new SectionDefinition<VehicleSectionModel>("vehicle-section", this.frontPage, VehicleSectionModel);
    readonly vehicleLicenseNumberField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-license-number", "License Number", this.vehicleSection, StringFieldModel);
    readonly vehicleLicenseStateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-license-state", "License State", this.vehicleSection, StringFieldModel)
    readonly vehicleMakeField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-make", "Make", this.vehicleSection, StringFieldModel);
    readonly vehicleYearField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("vehicle-year", "Year", this.vehicleSection, NumberFieldModel)
    readonly vehicleAutoField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-auto", "Auto", this.vehicleSection, BooleanFieldModel);
    readonly vehicleBicycleField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-bicycle", "Bicycle", this.vehicleSection, BooleanFieldModel)
    readonly vehicleCombinationField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-combination", "Combination", this.vehicleSection, BooleanFieldModel);
    readonly vehicleCommercialVehicleField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-commercial-vehicle", "Commercial Vehicle", this.vehicleSection, BooleanFieldModel);
    readonly vehicleHazardousMaterialsField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-hazardous-materials", "Hazardous Materials", this.vehicleSection, BooleanFieldModel);
    readonly vehicleMopedField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-moped", "Moped", this.vehicleSection, BooleanFieldModel);
    readonly vehicleMotorcycleField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-motorcycle", "Motorcycle", this.vehicleSection, BooleanFieldModel);
    readonly vehiclePedestrianField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-pedestrian", "Pedestrian", this.vehicleSection, BooleanFieldModel);
    readonly vehicleOtherField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("vehicle-other", "Other", this.vehicleSection, BooleanFieldModel);

    readonly ownerSection: SectionDefinition<OwnerSectionModel> = new SectionDefinition<OwnerSectionModel>("owner-section", this.frontPage, OwnerSectionModel);
    readonly ownerFirstNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("owner-first-name", "First Name", this.ownerSection, StringFieldModel);
    readonly ownerMiddleNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("owner-middle-name", "Middle Name", this.ownerSection, StringFieldModel)
    readonly ownerLastNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("owner-last-name", "Last Name", this.ownerSection, StringFieldModel);
    readonly ownerStreetAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("owner-street-address", "Street Address", this.ownerSection, StringFieldModel)
    readonly ownerCityField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("owner-city", "City", this.ownerSection, StringFieldModel);
    readonly ownerStateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("owner-state", "State", this.ownerSection, StringFieldModel);
    readonly ownerZipCodeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("owner-zip-code", "Zip Code", this.ownerSection, NumberFieldModel);

    readonly courtSection: SectionDefinition<CourtSectionModel> = new SectionDefinition<CourtSectionModel>("court-section", this.frontPage, CourtSectionModel);
    readonly courtNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("court-name", "Name of Trial Court", this.courtSection, StringFieldModel);
    readonly courtStreetAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("court-street-address", "Street Address", this.courtSection, StringFieldModel);
    readonly courtDateOfTrialField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("court-date-of-trial", "Date of Trial", this.courtSection, StringFieldModel);
    readonly courtTimeOfTrialField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("court-time-of-trial", "Time of Trial", this.courtSection, StringFieldModel);
    readonly courtCityField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("court-city", "City", this.courtSection, StringFieldModel);
    readonly courtStateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("court-state", "State", this.courtSection, StringFieldModel);
    readonly courtZipCodeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("court-zip-code", "Zip Code", this.courtSection, NumberFieldModel);

    readonly violationSection: SectionDefinition<ViolationSectionModel> = new SectionDefinition<ViolationSectionModel>("violation-section", this.frontPage, ViolationSectionModel);
    readonly violationSectionNumberField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-section-number", "Violation Section No.", this.violationSection, StringFieldModel);
    readonly violationDescriptionField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-description", "Violation - Court Appearance Required", this.violationSection, StringFieldModel);
    readonly violationCourtAppearanceRequiredYesField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("violation-court-appearance-required-yes", "Court Appearance Required (Yes)", this.violationSection, BooleanFieldModel);
    readonly violationCourtAppearanceRequiredNoField: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("violation-court-appearance-required-no", "Court Appearance Required (No)", this.violationSection, BooleanFieldModel);
    readonly violationDateOfViolationField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-date-of-violation", "Date of Violation", this.violationSection, StringFieldModel);
    readonly violationTimeOfViolationField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-time-of-violation", "Time of Viol.", this.violationSection, StringFieldModel);
    readonly violationScPointsField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("violation-sc-points", "SC Points", this.violationSection, NumberFieldModel);
    readonly violationBloodAlcoholLevelField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-blood-alcohol-level", "Blood Alcohol Level", this.violationSection, StringFieldModel);

    readonly violationLocationSection: SectionDefinition<ViolationLocationSectionModel> = new SectionDefinition<ViolationLocationSectionModel>("violation-location-section", this.frontPage, ViolationLocationSectionModel);
    readonly violationLocationField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-location", "Violation Location", this.violationLocationSection, StringFieldModel);
    readonly violationLocationCountyField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-county", "County", this.violationLocationSection, StringFieldModel);
    readonly violationLocationLatitudeField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-latitude", "Latitude", this.violationLocationSection, StringFieldModel);
    readonly violationLocationLongitudeField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-longitude", "Longitude", this.violationLocationSection, StringFieldModel);
    readonly violationLocationCityField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-city", "City", this.violationLocationSection, StringFieldModel);
    
    readonly arrestingOfficerSection: SectionDefinition<ArrestingOfficerSectionModel> = new SectionDefinition<ArrestingOfficerSectionModel>("arresting-officer-section", this.frontPage, ArrestingOfficerSectionModel);
    readonly arrestingOfficerNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("arresting-officer-name", "Name and Rank of Arresting Officer", this.arrestingOfficerSection, StringFieldModel);
    readonly arrestingOfficerRankField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("arresting-officer-rank", "Rank", this.arrestingOfficerSection, StringFieldModel);
    readonly arrestingOfficerSccjaOfficerNumberField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("arresting-officer-sccja-officer-number", "SCCJA Officer Number", this.arrestingOfficerSection, StringFieldModel);
    readonly arrestingOfficerBailDepositedField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("arresting-officer-bail-deposited", "Bail Deposited", this.arrestingOfficerSection, StringFieldModel);
    readonly arrestingOfficerDateOfArrestField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("arresting-officer-date-of-arrest", "Date of Arrest", this.arrestingOfficerSection, StringFieldModel);
    readonly arrestingOfficerBondAmountRequestedField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("arresting-officer-bond-amount-requested", "Bond Amount Requested", this.arrestingOfficerSection, StringFieldModel);

    readonly footerSection: SectionDefinition<FooterSectionModel> = new SectionDefinition<FooterSectionModel>("footer-section", this.frontPage, FooterSectionModel);
    readonly footerTicketNumberField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("footer-ticket-number", "Ticket Number", this.footerSection, StringFieldModel);

    readonly noticePage: PageDefinition<NoticePageModel> = new PageDefinition<NoticePageModel>("notice-page", this.formDefinition, NoticePageModel);
}