import { ISection, FieldDefinition, FormModel, NumberFieldModel, SectionModel, StringFieldModel } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";

export interface IPersonSection extends ISection {
}

export interface IPersonSectionModel extends IPersonSection {
}

/**
 * Represents the model for the person section of the first page in the demo form.
 * This class extends the `SectionModel` and implements the `IPersonSectionModel` interface.
 * It provides field definitions for various person-related data.
 *
 * @extends SectionModel
 * @implements IPersonSectionModel
 */
export class PersonSectionModel extends SectionModel implements IPersonSectionModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>("demo-form-schema");

    private readonly firstName: FieldDefinition<StringFieldModel> = this.schema.personFirstNameField;
    private readonly lastName: FieldDefinition<StringFieldModel> = this.schema.personLastNameField;
    private readonly age: FieldDefinition<NumberFieldModel> = this.schema.personAgeField;
    private readonly dateOfBirth: FieldDefinition<StringFieldModel> = this.schema.personDateOfBirthField;
    private readonly address: FieldDefinition<StringFieldModel> = this.schema.personAddressField;
    private readonly city: FieldDefinition<StringFieldModel> = this.schema.personCityField;
    private readonly state: FieldDefinition<StringFieldModel> = this.schema.personStateField;
    private readonly zipCode: FieldDefinition<NumberFieldModel> = this.schema.personZipCodeField;

    /**
     * Retrieves the first name as a `StringFieldModel`.
     *
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the first name.
     */
    public getFirstName(): StringFieldModel {
        return this.get<StringFieldModel>(this.firstName);
    }

    /**
     * Retrieves the last name as a `StringFieldModel`.
     *
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the last name.
     */
    public getLastName(): StringFieldModel {
        return this.get<StringFieldModel>(this.lastName);
    }

    /**
     * Retrieves the age as a `NumberFieldModel` instance.
     * 
     * @return {NumberFieldModel} The `NumberFieldModel` representing the age.
     */
    public getAge(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.age);
    }

    /**
     * Retrieves the date of birth as a `StringFieldModel`.
     * 
     * @return {StringFieldModel} The `StringFieldModel` representing the date of birth.
     */
    public getDateOfBirth(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfBirth);
    }

    /**
     * Retrieves the address as a `StringFieldModel`.
     *
     * @return {StringFieldModel} The address field model.
     */
    public getAddress(): StringFieldModel {
        return this.get<StringFieldModel>(this.address);
    }

    /**
     * Retrieves the city as a `StringFieldModel`.
     *
     * @return {StringFieldModel} The city field model.
     */
    public getCity(): StringFieldModel {
        return this.get<StringFieldModel>(this.city);
    }

    /**
     * Retrieves the state as a `StringFieldModel`.
     *
     * @return {StringFieldModel} The state field model.
     */
    public getState(): StringFieldModel {
        return this.get<StringFieldModel>(this.state);
    }

    /**
     * Retrieves the zip code as a `NumberFieldModel`.
     * 
     * @return {NumberFieldModel} The `NumberFieldModel` representing the zip code.
     */
    public getZipCode(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.zipCode);
    }
}