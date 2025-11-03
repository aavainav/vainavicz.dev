import { 
    ISection,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface ICourtSection extends ISection {
}

export interface ICourtSectionModel extends ICourtSection {
}

/**
 * Represents the model for the court section of the front page in the s438 form.
 * This class extends the `SectionModel` and implements the `ICourtSectionModel` interface.
 * It provides field definitions for various court-related data.
 *
 * @extends SectionModel
 * @implements ICourtSectionModel
 */
export class CourtSectionModel extends SectionModel implements ICourtSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    private readonly courtName: FieldDefinition<StringFieldModel> = this.schema.courtNameField;
    private readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.courtStreetAddressField;
    private readonly dateOfTrial: FieldDefinition<StringFieldModel> = this.schema.courtDateOfTrialField;
    private readonly timeOfTrial: FieldDefinition<StringFieldModel> = this.schema.courtTimeOfTrialField;
    private readonly city: FieldDefinition<StringFieldModel> = this.schema.courtCityField;
    private readonly state: FieldDefinition<StringFieldModel> = this.schema.courtStateField;
    private readonly zipCode: FieldDefinition<NumberFieldModel> = this.schema.courtZipCodeField;

    /**
     * Retrieves the court name field model.
     *
     * @returns {StringFieldModel} The model representing the court name field.
     */
    public getCourtName(): StringFieldModel {
        return this.get<StringFieldModel>(this.courtName);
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
     * Retrieves the date of trial field model.
     *
     * @returns {StringFieldModel} The model representing the date of trial field.
     */
    public getDateOfTrial(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfTrial);
    }

    /**
     * Retrieves the time of trial field model.
     *
     * @returns {StringFieldModel} The model representing the time of trial field.
     */
    public getTimeOfTrial(): StringFieldModel {
        return this.get<StringFieldModel>(this.timeOfTrial);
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
     * @returns {NumberFieldModel} The model representing the zip code field.
     */
    public getZipCode(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.zipCode);
    }
} 