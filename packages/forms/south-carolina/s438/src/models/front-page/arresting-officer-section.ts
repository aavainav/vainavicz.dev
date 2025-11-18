import { 
    ISection,
    FieldDefinition,
    FormModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IArrestingOfficerSection extends ISection {
}

export interface IArrestingOfficerSectionModel extends IArrestingOfficerSection {
}

/**
 * Represents the model for the arresting officer section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IArrestingOfficerSectionModel` interface.
 * It provides field definitions for various arresting officer-related data.
 *
 * @extends SectionModel
 * @implements IArrestingOfficerSectionModel
 */
export class ArrestingOfficerSectionModel extends SectionModel implements IArrestingOfficerSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    private readonly officerName: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerNameField;
    private readonly officerRank: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerRankField;
    private readonly sccjaOfficerNumber: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerSccjaOfficerNumberField;
    private readonly bailDeposited: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerBailDepositedField;
    private readonly dateOfArrest: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerDateOfArrestField;
    private readonly bondAmountRequested: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerBondAmountRequestedField;
    
    /**
     * Retrieves the officer's name field model.
     *
     * @returns {StringFieldModel} The model representing the officer's name.
     */
    public getOfficerName(): StringFieldModel {
        return this.get<StringFieldModel>(this.officerName);
    }

    /**
     * Retrieves the officer's rank field model.
     *
     * @returns {StringFieldModel} The model representing the officer's rank.
     */
    public getOfficerRank(): StringFieldModel {
        return this.get<StringFieldModel>(this.officerRank);
    }

    /**
     * Retrieves the SCCJA (South Carolina Criminal Justice Academy) officer number field model.
     *
     * @returns {StringFieldModel} The model representing the SCCJA officer number field.
     */
    public getSccjaOfficerNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.sccjaOfficerNumber);
    }

    /**
     * Retrieves the bail deposited field model.
     *
     * @returns {StringFieldModel} The model representing the bail deposited field.
     */
    public getBailDeposited(): StringFieldModel {
        return this.get<StringFieldModel>(this.bailDeposited);
    }

    /**
     * Retrieves the date of arrest field model.
     *
     * @returns {StringFieldModel} The model representing the date of arrest field.
     */
    public getDateOfArrest(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfArrest);
    }

    /**
     * Retrieves the bond amount requested field model.
     *
     * @returns {StringFieldModel} The model representing the bond amount requested field.
     */
    public getBondAmountRequested(): StringFieldModel {
        return this.get<StringFieldModel>(this.bondAmountRequested);
    }
} 