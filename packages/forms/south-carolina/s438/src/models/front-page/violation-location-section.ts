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

/**
 * Represents the model for the violation location section of the front page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolationLocationSectionModel` interface.
 * It provides field definitions for various violation location-related data.
 *
 * @extends SectionModel
 * @implements IViolationLocationSectionModel
 */
export class ViolationLocationSectionModel extends SectionModel implements IViolationLocationSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    private readonly violationLocation: FieldDefinition<StringFieldModel> = this.schema.violationLocationField;
    private readonly violationLocationCounty: FieldDefinition<StringFieldModel> = this.schema.violationLocationCountyField;
    private readonly violationLocationLatitude: FieldDefinition<StringFieldModel> = this.schema.violationLocationLatitudeField;
    private readonly violationLocationLongitude: FieldDefinition<StringFieldModel> = this.schema.violationLocationLongitudeField;
    private readonly violationLocationCity: FieldDefinition<StringFieldModel> = this.schema.violationLocationCityField;

    /**
     * Retrieves the violation location field model.
     *
     * @returns {StringFieldModel} The model representing the violation location.
     */
    public getViolationLocation(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocation);
    }

    /**
     * Retrieves the violation location county field model.
     *
     * @returns {StringFieldModel} The model representing the county of the violation location.
     */
    public getViolationLocationCounty(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationCounty);
    }

    /**
     * Retrieves the violation latitude field model.
     *
     * @returns {StringFieldModel} The latitude of the violation location.
     */
    public getViolationLocationLatitude(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationLatitude);
    }

    /**
     * Retrieves the violation longitude field model.
     *
     * @returns {StringFieldModel} The longitude of the violation location.
     */
    public getViolationLocationLongitude(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationLongitude);
    }

    /**
     * Retrieves the violation location city field model.
     *
     * @returns {StringFieldModel} The model representing the city of the violation location.
     */
    public getViolationLocationCity(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationLocationCity);
    }
} 