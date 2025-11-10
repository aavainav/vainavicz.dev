import { 
    ISection,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IOwnerSection extends ISection {
}

export interface IOwnerSectionModel extends IOwnerSection {
}

/**
 * Represents the model for the owner section of the front page in the s438 form.
 * This class extends the `SectionModel` and implements the `IOwnerSectionModel` interface.
 * It provides field definitions for various owner-related data.
 *
 * @extends SectionModel
 * @implements IOwnerSectionModel
 */
export class OwnerSectionModel extends SectionModel implements IOwnerSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    private readonly firstName: FieldDefinition<StringFieldModel> = this.schema.ownerFirstNameField;
    private readonly middleName: FieldDefinition<StringFieldModel> = this.schema.ownerMiddleNameField;
    private readonly lastName: FieldDefinition<StringFieldModel> = this.schema.ownerLastNameField;
    private readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.ownerStreetAddressField;
    private readonly city: FieldDefinition<StringFieldModel> = this.schema.ownerCityField;
    private readonly state: FieldDefinition<StringFieldModel> = this.schema.ownerStateField;
    private readonly zipCode: FieldDefinition<NumberFieldModel> = this.schema.ownerZipCodeField;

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
     * @returns {NumberFieldModel} The model representing the zip code field.
     */
    public getZipCode(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.zipCode);
    }
} 