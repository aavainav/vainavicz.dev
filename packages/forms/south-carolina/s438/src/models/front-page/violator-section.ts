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
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema);

    public readonly firstName: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorFirstName;
    public readonly middleName: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorMiddleName;
    public readonly lastName: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorLastName;
    public readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorStreetAddress;
    public readonly city: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorCity;
    public readonly state: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorState;
    public readonly zipCode: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorZipCode;
    public readonly driverLicenseState: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorDriverLicenseState;
    public readonly driverLicenseNumber: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorDriverLicenseNumber;
    public readonly driverLicenseClass: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorDriverLicenseClass;
    public readonly commercialDriverLicenseYes: FieldDefinition<BooleanFieldModel> = this.schema.violatorFields.violatorCommercialDriverLicenseYes;
    public readonly commercialDriverLicenseNo: FieldDefinition<BooleanFieldModel> = this.schema.violatorFields.violatorCommercialDriverLicenseNo;
    public readonly race: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorRace;
    public readonly sex: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorSex;
    public readonly dateOfBirth: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorDateOfBirth;
    public readonly height: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorHeight;
    public readonly weight: FieldDefinition<NumberFieldModel> = this.schema.violatorFields.violatorWeight;
    public readonly hairColor: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorHairColor;
    public readonly eyeColor: FieldDefinition<StringFieldModel> = this.schema.violatorFields.violatorEyeColor;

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