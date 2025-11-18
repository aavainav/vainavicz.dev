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

/**
 * Represents the model for the violation section of the front page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolationSectionModel` interface.
 * It provides field definitions for various violation-related data.
 *
 * @extends SectionModel
 * @implements IViolationSectionModel
 */
export class ViolationSectionModel extends SectionModel implements IViolationSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    private readonly sectionNumber: FieldDefinition<StringFieldModel> = this.schema.violationSectionNumberField;
    private readonly description: FieldDefinition<StringFieldModel> = this.schema.violationDescriptionField;
    private readonly courtAppearanceRequiredYes: FieldDefinition<BooleanFieldModel> = this.schema.violationCourtAppearanceRequiredYesField;
    private readonly courtAppearanceRequiredNo: FieldDefinition<BooleanFieldModel> = this.schema.violationCourtAppearanceRequiredNoField;
    private readonly dateOfViolation: FieldDefinition<StringFieldModel> = this.schema.violationDateOfViolationField;
    private readonly timeOfViolation: FieldDefinition<StringFieldModel> = this.schema.violationTimeOfViolationField;
    private readonly scPoints: FieldDefinition<NumberFieldModel> = this.schema.violationScPointsField;
    private readonly bloodAlcoholLevel: FieldDefinition<StringFieldModel> = this.schema.violationBloodAlcoholLevelField;

    /**
     * Retrieves the section number field model.
     *
     * @returns {StringFieldModel} The model representing the section number field.
     */
    public getSectionNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.sectionNumber);
    }

    /**
     * Retrieves the description field model.
     *
     * @returns {StringFieldModel} The model representing the description field.
     */
    public getDescription(): StringFieldModel {
        return this.get<StringFieldModel>(this.description);
    }

    /**
     * Retrieves the court appearance required yes field model.
     *
     * @returns {BooleanFieldModel} The model representing the "Court Appearance Required - Yes" field.
     */
    public getCourtAppearanceRequiredYes(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.courtAppearanceRequiredYes);
    }

    /**
     * Retrieves the court appearance required no field model.
     *
     * @returns {BooleanFieldModel} The model representing the "Court Appearance Required - No" field.
     */
    public getCourtAppearanceRequiredNo(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.courtAppearanceRequiredNo);
    }

    /**
     * Retrieves the date of the violation field model.
     *
     * @returns {StringFieldModel} The model representing the date of the violation field.
     */
    public getDateOfViolation(): StringFieldModel {
        return this.get<StringFieldModel>(this.dateOfViolation);
    }

    /**
     * Retrieves the time of the violation field model.
     *
     * @returns {StringFieldModel} The model representing the time of the violation field.
     */
    public getTimeOfViolation(): StringFieldModel {
        return this.get<StringFieldModel>(this.timeOfViolation);
    }

    /**
     * Retrieves the South Carolina points field model.
     *
     * @returns {NumberFieldModel} The model representing the South Carolina points field.
     */
    public getScPoints(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.scPoints);
    }

    /**
     * Retrieves the blood alcohol level field model.
     *
     * @returns {StringFieldModel} The model representing the blood alcohol level field.
     */
    public getBloodAlcoholLevel(): StringFieldModel {
        return this.get<StringFieldModel>(this.bloodAlcoholLevel);
    }
}