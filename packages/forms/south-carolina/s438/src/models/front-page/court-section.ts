import { 
    ISection,
    FieldDefinition,
    FormModel,
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface ICourtSection extends ISection {
}

export interface ICourtSectionModel extends ICourtSection {
}

/** Represents the model for the court section of the s438 form's front page. */
export class CourtSectionModel extends SectionModel implements ICourtSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema);

    public readonly courtName: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtName;
    public readonly streetAddress: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtStreetAddress;
    public readonly dateOfTrial: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtDateOfTrial;
    public readonly timeOfTrial: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtTimeOfTrial;
    public readonly city: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtCity;
    public readonly state: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtState;
    public readonly zipCode: FieldDefinition<StringFieldModel> = this.schema.courtFields.courtZipCode;

    /** Retrieves the court name field model. */
    public getCourtName(): StringFieldModel {
        return this.get<StringFieldModel>(this.courtName);
    }

    /** Retrieves the street address field model. */
    public getStreetAddress(): StringFieldModel {
        return this.get<StringFieldModel>(this.streetAddress);
    }

    /** Retrieves the date of trial field model. */
    public getDateOfTrial(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfTrial);
    }

    /** Retrieves the time of trial field model. */
    public getTimeOfTrial(): StringFieldModel {
        return this.get<StringFieldModel>(this.timeOfTrial);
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
} 