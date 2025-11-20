import { 
    FieldDefinition, 
    FormDefinition,
    NumberFieldModel,
    PageDefinition,
    Schema,
    SectionDefinition,
    StringFieldModel
} from "@forms/core";
import { DemoFormModel } from "./demo-form-model";
import { FirstPageModel } from "./first-page/first-page";
import { SecondPageModel } from "./second-page/second-page";
import { AgencySectionModel } from "./first-page/agency-section";
import { PersonSectionModel } from "./first-page/person-section";
import { VehicleSectionModel } from "./first-page/vehicle-section";
import { AgencySectionModel as SecondPageAgencySectionModel } from "./second-page/agency-section";
import { ViolationSectionModel } from "./second-page/violation-section";


export interface IDemoFormSchema {
    readonly formDefinition: FormDefinition<DemoFormModel>;

    readonly firstPage: PageDefinition<FirstPageModel>;

    readonly agencySection: SectionDefinition<AgencySectionModel>;
    readonly agencyNameField: FieldDefinition<StringFieldModel>;
    readonly agencyOriField: FieldDefinition<StringFieldModel>;
    readonly agencyCodeField: FieldDefinition<NumberFieldModel>;
    readonly agencyAddressField: FieldDefinition<StringFieldModel>;

    readonly personSection: SectionDefinition<PersonSectionModel>;
    readonly personFirstNameField: FieldDefinition<StringFieldModel>;
    readonly personLastNameField: FieldDefinition<StringFieldModel>;
    readonly personAgeField: FieldDefinition<NumberFieldModel>;
    readonly personDateOfBirthField: FieldDefinition<StringFieldModel>;
    readonly personAddressField: FieldDefinition<StringFieldModel>;
    readonly personCityField: FieldDefinition<StringFieldModel>;
    readonly personStateField: FieldDefinition<StringFieldModel>;
    readonly personZipCodeField: FieldDefinition<StringFieldModel>;

    readonly vehicleSection: SectionDefinition<VehicleSectionModel>;
    readonly vehicleMakeField: FieldDefinition<StringFieldModel>;
    readonly vehicleModelField: FieldDefinition<StringFieldModel>;
    readonly vehicleYearField: FieldDefinition<NumberFieldModel>;
    readonly vehicleVinField: FieldDefinition<StringFieldModel>;
    readonly vehicleLicensePlateField: FieldDefinition<StringFieldModel>;
    readonly vehicleColorField: FieldDefinition<StringFieldModel>;

    readonly secondPage: PageDefinition<SecondPageModel>;

    readonly secondPageAgencySection: SectionDefinition<SecondPageAgencySectionModel>;
    readonly secondPageAgencyNameField: FieldDefinition<StringFieldModel>;
    readonly secondPageAgencyOriField: FieldDefinition<StringFieldModel>;
    readonly secondPageAgencyCodeField: FieldDefinition<NumberFieldModel>;
    readonly secondPageAgencyAddressField: FieldDefinition<StringFieldModel>;

    readonly violationSection: SectionDefinition<ViolationSectionModel>;
    readonly violationCodeField: FieldDefinition<StringFieldModel>;
    readonly violationDescriptionField: FieldDefinition<StringFieldModel>;
}

/**
 * Represents the schema definition for the demo form.
 * This class defines the structure of the form, including its pages, sections, and fields.
 * 
 * @implements {IDemoFormSchema} - The interface that this class implements.
 */
export class DemoFormSchema extends Schema implements IDemoFormSchema {
    readonly formDefinition: FormDefinition<DemoFormModel> = new FormDefinition<DemoFormModel>("demo-form", DemoFormModel);

    readonly firstPage: PageDefinition<FirstPageModel> = new PageDefinition<FirstPageModel>("first-page", this.formDefinition, FirstPageModel);

    readonly agencySection: SectionDefinition<AgencySectionModel> = new SectionDefinition<AgencySectionModel>("agency-section", this.firstPage, AgencySectionModel);
    readonly agencyNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-name", "Agency Name", this.agencySection, StringFieldModel);
    readonly agencyOriField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-ori", "Agency ORI", this.agencySection, StringFieldModel);
    readonly agencyCodeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("agency-code", "Agency Code", this.agencySection, NumberFieldModel);
    readonly agencyAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-address", "Agency Address", this.agencySection, StringFieldModel);

    readonly personSection: SectionDefinition<PersonSectionModel> = new SectionDefinition<PersonSectionModel>("person-section", this.firstPage, PersonSectionModel);
    readonly personFirstNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-first-name", "First Name", this.personSection, StringFieldModel);
    readonly personLastNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-last-name", "Last Name", this.personSection, StringFieldModel);
    readonly personAgeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("person-age", "Age", this.personSection, NumberFieldModel);
    readonly personDateOfBirthField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-date-of-birth", "Date of Birth", this.personSection, StringFieldModel);
    readonly personAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-address", "Address", this.personSection, StringFieldModel);
    readonly personCityField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-city", "City", this.personSection, StringFieldModel);
    readonly personStateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-state", "State", this.personSection, StringFieldModel);
    readonly personZipCodeField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("person-zip-code", "Zip Code", this.personSection, StringFieldModel);

    readonly vehicleSection: SectionDefinition<VehicleSectionModel> = new SectionDefinition<VehicleSectionModel>("vehicle-section", this.firstPage, VehicleSectionModel);
    readonly vehicleMakeField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-make", "Make", this.vehicleSection, StringFieldModel);
    readonly vehicleModelField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-model", "Model", this.vehicleSection, StringFieldModel);
    readonly vehicleYearField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("vehicle-year", "Year", this.vehicleSection, NumberFieldModel);
    readonly vehicleVinField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-vin", "VIN", this.vehicleSection, StringFieldModel);
    readonly vehicleLicensePlateField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-license-plate", "License Plate", this.vehicleSection, StringFieldModel);
    readonly vehicleColorField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("vehicle-color", "Color", this.vehicleSection, StringFieldModel);

    readonly secondPage: PageDefinition<SecondPageModel> = new PageDefinition<SecondPageModel>("second-page", this.formDefinition, SecondPageModel);
    readonly secondPageAgencySection: SectionDefinition<SecondPageAgencySectionModel> = new SectionDefinition<SecondPageAgencySectionModel>("agency-section", this.secondPage, SecondPageAgencySectionModel);
    readonly secondPageAgencyNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-name", "Agency Name", this.secondPageAgencySection, StringFieldModel);
    readonly secondPageAgencyOriField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-ori", "Agency ORI", this.secondPageAgencySection, StringFieldModel)
    readonly secondPageAgencyCodeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("agency-code", "Agency Code", this.secondPageAgencySection, NumberFieldModel);
    readonly secondPageAgencyAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-address", "Agency Address", this.secondPageAgencySection, StringFieldModel);

    readonly violationSection: SectionDefinition<ViolationSectionModel> = new SectionDefinition<ViolationSectionModel>("violation-section", this.secondPage, ViolationSectionModel);
    readonly violationCodeField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-code", "Violation Code", this.violationSection, StringFieldModel);
    readonly violationDescriptionField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("violation-description", "Violation Description", this.violationSection, StringFieldModel);
}