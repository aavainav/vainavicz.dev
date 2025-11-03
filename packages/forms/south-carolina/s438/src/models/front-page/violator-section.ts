import { 
    ISection,
    BooleanFieldModel,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IViolatorSection extends ISection {
}

export interface IViolatorSectionModel extends IViolatorSection {
}

/**
 * Represents the model for the violator section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolatorSectionModel` interface.
 * It provides field definitions for various violator-related data.
 *
 * @extends SectionModel
 * @implements IViolatorSectionModel
 */
export class ViolatorSectionModel extends SectionModel implements IViolatorSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");
    
    private readonly firstName: FieldDefinition<StringFieldModel> = this.schema.violatorFirstNameField;
    private readonly middleName: FieldDefinition<StringFieldModel> = this.schema.violatorMiddleNameField;
    private readonly lastName: FieldDefinition<StringFieldModel> = this.schema.violatorLastNameField;
    private readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.violatorStreetAddressField;
    private readonly city: FieldDefinition<StringFieldModel> = this.schema.violatorCityField;
    private readonly state: FieldDefinition<StringFieldModel> = this.schema.violatorStateField;
    private readonly zipCode: FieldDefinition<NumberFieldModel> = this.schema.violatorZipCodeField;
    private readonly driverLicenseState: FieldDefinition<StringFieldModel> = this.schema.violatorDriverLicenseStateField;
    private readonly driverLicenseNumber: FieldDefinition<StringFieldModel> = this.schema.violatorDriverLicenseNumberField;
    private readonly driverLicenseClass: FieldDefinition<StringFieldModel> = this.schema.violatorDriverLicenseClassField;
    private readonly commercialDriverLicenseYes: FieldDefinition<BooleanFieldModel> = this.schema.violatorCommercialDriverLicenseYesField;
    private readonly commercialDriverLicenseNo: FieldDefinition<BooleanFieldModel> = this.schema.violatorCommercialDriverLicenseNoField;
    private readonly race: FieldDefinition<StringFieldModel> = this.schema.violatorRaceField;
    private readonly sex: FieldDefinition<StringFieldModel> = this.schema.violatorSexField;
    private readonly dateOfBirth: FieldDefinition<StringFieldModel> = this.schema.violatorDateOfBirthField;
    private readonly height: FieldDefinition<StringFieldModel> = this.schema.violatorHeightField;
    private readonly weight: FieldDefinition<NumberFieldModel> = this.schema.violatorWeightField;
    private readonly hairColor: FieldDefinition<StringFieldModel> = this.schema.violatorHairColorField;
    private readonly eyeColor: FieldDefinition<StringFieldModel> = this.schema.violatorEyeColorField;
} 