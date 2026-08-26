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

/** Represents the model for the violator section of the s438 form's front page. */
export class ViolatorSectionModel extends SectionModel implements IViolatorSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);
    
    public readonly firstName: FieldDefinition<StringFieldModel> = this.schema.violatorFirstNameField;
    public readonly middleName: FieldDefinition<StringFieldModel> = this.schema.violatorMiddleNameField;
    public readonly lastName: FieldDefinition<StringFieldModel> = this.schema.violatorLastNameField;
    public readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.violatorStreetAddressField;
    public readonly city: FieldDefinition<StringFieldModel> = this.schema.violatorCityField;
    public readonly state: FieldDefinition<StringFieldModel> = this.schema.violatorStateField;
    public readonly zipCode: FieldDefinition<StringFieldModel> = this.schema.violatorZipCodeField;
    public readonly driverLicenseState: FieldDefinition<StringFieldModel> = this.schema.violatorDriverLicenseStateField;
    public readonly driverLicenseNumber: FieldDefinition<StringFieldModel> = this.schema.violatorDriverLicenseNumberField;
    public readonly driverLicenseClass: FieldDefinition<StringFieldModel> = this.schema.violatorDriverLicenseClassField;
    public readonly commercialDriverLicenseYes: FieldDefinition<BooleanFieldModel> = this.schema.violatorCommercialDriverLicenseYesField;
    public readonly commercialDriverLicenseNo: FieldDefinition<BooleanFieldModel> = this.schema.violatorCommercialDriverLicenseNoField;
    public readonly race: FieldDefinition<StringFieldModel> = this.schema.violatorRaceField;
    public readonly sex: FieldDefinition<StringFieldModel> = this.schema.violatorSexField;
    public readonly dateOfBirth: FieldDefinition<StringFieldModel> = this.schema.violatorDateOfBirthField;
    public readonly height: FieldDefinition<StringFieldModel> = this.schema.violatorHeightField;
    public readonly weight: FieldDefinition<NumberFieldModel> = this.schema.violatorWeightField;
    public readonly hairColor: FieldDefinition<StringFieldModel> = this.schema.violatorHairColorField;
    public readonly eyeColor: FieldDefinition<StringFieldModel> = this.schema.violatorEyeColorField;

    /** Retrieves the first name field model. */
    public getFirstName(): StringFieldModel {
        return this.get<StringFieldModel>(this.firstName);
    }

    /** Retrieves the middle name field model. */
    public getMiddleName(): StringFieldModel {
        return this.get<StringFieldModel>(this.middleName);
    }

    /** Retrieves the last name field model. */
    public getLastName(): StringFieldModel {
        return this.get<StringFieldModel>(this.lastName);
    }

    /** Retrieves the street address field model. */
    public getStreetAddress(): StringFieldModel {
        return this.get<StringFieldModel>(this.streetAddress);
    }

    /** Retrieves the city field model. */
    public getCity(): StringFieldModel {
        return this.get<StringFieldModel>(this.city);
    }

    /** Retrieves the state field model. */
    public getState(): StringFieldModel {
        return this.get<StringFieldModel>(this.state);
    }

    /** Retrieves the zip code field model. */
    public getZipCode(): StringFieldModel {
        return this.get<StringFieldModel>(this.zipCode);
    }

    /** Retrieves the driver license state field model. */
    public getDriverLicenseState(): StringFieldModel {
        return this.get<StringFieldModel>(this.driverLicenseState);
    }

    /** Retrieves the driver license number field model. */
    public getDriverLicenseNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.driverLicenseNumber);
    }

    /** Retrieves the driver license class field model. */
    public getDriverLicenseClass(): StringFieldModel {
        return this.get<StringFieldModel>(this.driverLicenseClass);
    }

    /** Retrieves the commercial driver license yes field model. */
    public getCommercialDriverLicenseYes(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.commercialDriverLicenseYes);
    }

    /** Retrieves the commercial driver license no field model. */
    public getCommercialDriverLicenseNo(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.commercialDriverLicenseNo);
    }

    /** Retrieves the race field model. */
    public getRace(): StringFieldModel {
        return this.get<StringFieldModel>(this.race);
    }

    /** Retrieves the sex field model. */
    public getSex(): StringFieldModel {
        return this.get<StringFieldModel>(this.sex);
    }

    /** Retrieves the date of birth field model. */
    public getDateOfBirth(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfBirth);
    }

    /** Retrieves the height field model. */
    public getHeight(): StringFieldModel {
        return this.get<StringFieldModel>(this.height);
    }

    /** Retrieves the weight field model. */
    public getWeight(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.weight);
    }

    /** Retrieves the hair color field model. */
    public getHairColor(): StringFieldModel {
        return this.get<StringFieldModel>(this.hairColor);
    }

    /** Retrieves the eye color field model. */
    public getEyeColor(): StringFieldModel {
        return this.get<StringFieldModel>(this.eyeColor);
    }
} 