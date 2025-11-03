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

    readonly courtSection: SectionDefinition<CourtSectionModel>;

    readonly violationSection: SectionDefinition<ViolationSectionModel>;

    readonly violationLocationSection: SectionDefinition<ViolationLocationSectionModel>;

    readonly arrestingOfficerSection: SectionDefinition<ArrestingOfficerSectionModel>;

    readonly footerSection: SectionDefinition<FooterSectionModel>;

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
}