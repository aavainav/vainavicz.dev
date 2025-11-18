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
 * Represents the model for the violator section of the front page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolatorSectionModel` interface.
 * It provides field definitions for various violator-related data.
 *
 * @extends SectionModel
 * @implements IViolatorSectionModel
 */
export class ViolatorSectionModel extends SectionModel implements IViolatorSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);
    
    private readonly firstName: FieldDefinition<StringFieldModel> = this.schema.violatorFirstNameField;
    private readonly middleName: FieldDefinition<StringFieldModel> = this.schema.violatorMiddleNameField;
    private readonly lastName: FieldDefinition<StringFieldModel> = this.schema.violatorLastNameField;
    private readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.violatorStreetAddressField;
    private readonly city: FieldDefinition<StringFieldModel> = this.schema.violatorCityField;
    private readonly state: FieldDefinition<StringFieldModel> = this.schema.violatorStateField;
    private readonly zipCode: FieldDefinition<StringFieldModel> = this.schema.violatorZipCodeField;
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

    /**
     * Retrieves the first name field model.
     *
     * @returns {StringFieldModel} The model representing the first name field.
     */
    public getFirstName(): StringFieldModel {
        return this.get<StringFieldModel>(this.firstName);
    }

    /**
     * Retrieves the middle name field model.
     *
     * @returns {StringFieldModel} The model representing the middle name field.
     */
    public getMiddleName(): StringFieldModel {
        return this.get<StringFieldModel>(this.middleName);
    }

    /**
     * Retrieves the last name field model.
     *
     * @returns {StringFieldModel} The model representing the last name field.
     */
    public getLastName(): StringFieldModel {
        return this.get<StringFieldModel>(this.lastName);
    }

    /**
     * Retrieves the street address field model.
     *
     * @returns {StringFieldModel} The model representing the street address field.
     */
    public getStreetAddress(): StringFieldModel {
        return this.get<StringFieldModel>(this.streetAddress);
    }

    /**
     * Retrieves the city field model.
     *
     * @returns {StringFieldModel} The model representing the city field.
     */
    public getCity(): StringFieldModel {
        return this.get<StringFieldModel>(this.city);
    }

    /**
     * Retrieves the state field model.
     *
     * @returns {StringFieldModel} The model representing the state field.
     */
    public getState(): StringFieldModel {
        return this.get<StringFieldModel>(this.state);
    }

    /**
     * Retrieves the zip code field model.
     *
     * @returns {StringFieldModel} The model representing the zip code field.
     */
    public getZipCode(): StringFieldModel {
        return this.get<StringFieldModel>(this.zipCode);
    }

    /**
     * Retrieves the driver license state field model.
     *
     * @returns {StringFieldModel} The model representing the driver license state field.
     */
    public getDriverLicenseState(): StringFieldModel {
        return this.get<StringFieldModel>(this.driverLicenseState);
    }

    /**
     * Retrieves the driver license number field model.
     *
     * @returns {StringFieldModel} The model representing the driver license number field.
     */
    public getDriverLicenseNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.driverLicenseNumber);
    }

    /**
     * Retrieves the driver license class field model.
     *
     * @returns {StringFieldModel} The model representing the driver license class field.
     */
    public getDriverLicenseClass(): StringFieldModel {
        return this.get<StringFieldModel>(this.driverLicenseClass);
    }

    /**
     * Retrieves the commercial driver license yes field model.
     *
     * @returns {BooleanFieldModel} The model representing the commercial driver license yes field.
     */
    public getCommercialDriverLicenseYes(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.commercialDriverLicenseYes);
    }

    /**
     * Retrieves the commercial driver license no field model.
     *
     * @returns {BooleanFieldModel} The model representing the commercial driver license no field.
     */
    public getCommercialDriverLicenseNo(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.commercialDriverLicenseNo);
    }

    /**
     * Retrieves the race field model.
     *
     * @returns {StringFieldModel} The model representing the race field.
     */
    public getRace(): StringFieldModel {
        return this.get<StringFieldModel>(this.race);
    }

    /**
     * Retrieves the sex field model.
     *
     * @returns {StringFieldModel} The model representing the sex field.
     */
    public getSex(): StringFieldModel {
        return this.get<StringFieldModel>(this.sex);
    }

    /**
     * Retrieves the date of birth field model.
     *
     * @returns {StringFieldModel} The model representing the date of birth field.
     */
    public getDateOfBirth(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfBirth);
    }

    /**
     * Retrieves the height field model.
     *
     * @returns {StringFieldModel} The model representing the height field.
     */
    public getHeight(): StringFieldModel {
        return this.get<StringFieldModel>(this.height);
    }

    /**
     * Retrieves the weight field model.
     *
     * @returns {NumberFieldModel} The model representing the weight field.
     */
    public getWeight(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.weight);
    }

    /**
     * Retrieves the hair color field model.
     *
     * @returns {StringFieldModel} The model representing the hair color field.
     */
    public getHairColor(): StringFieldModel {
        return this.get<StringFieldModel>(this.hairColor);
    }

    /**
     * Retrieves the eye color field model.
     *
     * @returns {StringFieldModel} The model representing the eye color field.
     */
    public getEyeColor(): StringFieldModel {
        return this.get<StringFieldModel>(this.eyeColor);
    }
} 