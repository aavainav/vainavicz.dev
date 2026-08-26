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

/** Represents the model for the arresting officer section of the s438 form's front page. */
export class ArrestingOfficerSectionModel extends SectionModel implements IArrestingOfficerSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    public readonly officerName: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerNameField;
    public readonly officerRank: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerRankField;
    public readonly sccjaOfficerNumber: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerSccjaOfficerNumberField;
    public readonly bailDeposited: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerBailDepositedField;
    public readonly dateOfArrest: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerDateOfArrestField;
    public readonly bondAmountRequested: FieldDefinition<StringFieldModel> = this.schema.arrestingOfficerBondAmountRequestedField;
    
    /** Retrieves the officer's name field model. */
    public getOfficerName(): StringFieldModel {
        return this.get<StringFieldModel>(this.officerName);
    }

    /** Retrieves the officer's rank field model. */
    public getOfficerRank(): StringFieldModel {
        return this.get<StringFieldModel>(this.officerRank);
    }

    /** Retrieves the SCCJA (South Carolina Criminal Justice Academy) officer number field model. */
    public getSccjaOfficerNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.sccjaOfficerNumber);
    }

    /** Retrieves the bail deposited field model. */
    public getBailDeposited(): StringFieldModel {
        return this.get<StringFieldModel>(this.bailDeposited);
    }

    /** Retrieves the date of arrest field model. */
    public getDateOfArrest(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfArrest);
    }

    /** Retrieves the bond amount requested field model. */
    public getBondAmountRequested(): StringFieldModel {
        return this.get<StringFieldModel>(this.bondAmountRequested);
    }
} 