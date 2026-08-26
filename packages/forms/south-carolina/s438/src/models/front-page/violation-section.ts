import { 
    ISection,
    BooleanFieldModel,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IViolationSection extends ISection {
}

export interface IViolationSectionModel extends IViolationSection {
}

/** Represents the model for the violation section of the s438 form's front page. */
export class ViolationSectionModel extends SectionModel implements IViolationSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    public readonly sectionNumber: FieldDefinition<StringFieldModel> = this.schema.violationSectionNumberField;
    public readonly description: FieldDefinition<StringFieldModel> = this.schema.violationDescriptionField;
    public readonly courtAppearanceRequiredYes: FieldDefinition<BooleanFieldModel> = this.schema.violationCourtAppearanceRequiredYesField;
    public readonly courtAppearanceRequiredNo: FieldDefinition<BooleanFieldModel> = this.schema.violationCourtAppearanceRequiredNoField;
    public readonly dateOfViolation: FieldDefinition<StringFieldModel> = this.schema.violationDateOfViolationField;
    public readonly timeOfViolation: FieldDefinition<StringFieldModel> = this.schema.violationTimeOfViolationField;
    public readonly scPoints: FieldDefinition<NumberFieldModel> = this.schema.violationScPointsField;
    public readonly bloodAlcoholLevel: FieldDefinition<StringFieldModel> = this.schema.violationBloodAlcoholLevelField;

    /** Retrieves the section number field model. */
    public getSectionNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.sectionNumber);
    }

    /** Retrieves the description field model. */
    public getDescription(): StringFieldModel {
        return this.get<StringFieldModel>(this.description);
    }

    /** Retrieves the court appearance required yes field model. */
    public getCourtAppearanceRequiredYes(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.courtAppearanceRequiredYes);
    }

    /** Retrieves the court appearance required no field model. */
    public getCourtAppearanceRequiredNo(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.courtAppearanceRequiredNo);
    }

    /** Retrieves the date of the violation field model. */
    public getDateOfViolation(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfViolation);
    }

    /** Retrieves the time of the violation field model. */
    public getTimeOfViolation(): StringFieldModel {
        return this.get<StringFieldModel>(this.timeOfViolation);
    }

    /** Retrieves the South Carolina points field model. */
    public getScPoints(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.scPoints);
    }

    /** Retrieves the blood alcohol level field model. */
    public getBloodAlcoholLevel(): StringFieldModel {
        return this.get<StringFieldModel>(this.bloodAlcoholLevel);
    }
}