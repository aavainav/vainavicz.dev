import { 
    ISection,
    FieldDefinition,
    FormModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IViolationLocationSection extends ISection {
}

export interface IViolationLocationSectionModel extends IViolationLocationSection {
}

/** Represents the model for the violation location section of the s438 form's front page. */
export class ViolationLocationSectionModel extends SectionModel implements IViolationLocationSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    public readonly violationLocation: FieldDefinition<StringFieldModel> = this.schema.violationLocationField;
    public readonly violationLocationCounty: FieldDefinition<StringFieldModel> = this.schema.violationLocationCountyField;
    public readonly violationLocationLatitude: FieldDefinition<StringFieldModel> = this.schema.violationLocationLatitudeField;
    public readonly violationLocationLongitude: FieldDefinition<StringFieldModel> = this.schema.violationLocationLongitudeField;
    public readonly violationLocationCity: FieldDefinition<StringFieldModel> = this.schema.violationLocationCityField;

    /** Retrieves the violation location field model. */
    public getLocation(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocation);
    }

    /** Retrieves the violation location county field model. */
    public getCounty(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationCounty);
    }

    /** Retrieves the violation latitude field model. */
    public getLatitude(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationLatitude);
    }

    /** Retrieves the violation longitude field model. */
    public getLongitude(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationLongitude);
    }

    /** Retrieves the violation location city field model. */
    public getCity(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationCity);
    }
} 