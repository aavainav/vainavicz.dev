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
 * Represents the model for the violation section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolationSectionModel` interface.
 * It provides field definitions for various violation-related data.
 *
 * @extends SectionModel
 * @implements IViolationSectionModel
 */
export class ViolationSectionModel extends SectionModel implements IViolationSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    get path(): string {
        return "demoForm.pages.firstPage.sections.violationSection";
    }

    get sectionNumber(): FieldModel<FieldType.String> {
        return this.fields.sectionNumber as FieldModel<FieldType.String>;
    }

    get description(): FieldModel<FieldType.String> {
        return this.fields.description as FieldModel<FieldType.String>;
    }

    get courtAppearanceRequiredYes(): FieldModel<FieldType.Boolean> {
        return this.fields.courtAppearanceRequiredYes as FieldModel<FieldType.Boolean>;
    }

    get courtAppearanceRequiredNo(): FieldModel<FieldType.Boolean> {
        return this.fields.courtAppearanceRequiredNo as FieldModel<FieldType.Boolean>;
    }

    get dateOfViolation(): FieldModel<FieldType.String> {
        return this.fields.dateOfViolation as FieldModel<FieldType.String>;
    }

    get timeOfViolation(): FieldModel<FieldType.String> {
        return this.fields.timeOfViolation as FieldModel<FieldType.String>;
    }

    get scPoints(): FieldModel<FieldType.String> {
        return this.fields.scPoints as FieldModel<FieldType.String>;
    }

    get bloodAlcoholLevel(): FieldModel<FieldType.String> {
        return this.fields.bloodAlcoholLevel as FieldModel<FieldType.String>;
    }

    static create(title: string): ViolationSectionModel {
        return SectionModel.initialize<ViolationSectionModel>(
            ViolationSectionModel,
            {
                title, 
                fields: {
                    sectionNumber: FieldModel.initialize<FieldType.String>({ title: "Violation Section No.", type: FieldType.String }),
                    description: FieldModel.initialize<FieldType.String>({ title: "Violation - Court Appearance Required", type: FieldType.String }),
                    courtAppearanceRequiredYes: FieldModel.initialize<FieldType.Boolean>({ title: "Yes", type: FieldType.Boolean }),
                    courtAppearanceRequiredNo: FieldModel.initialize<FieldType.Boolean>({ title: "No", type: FieldType.Boolean }),
                    dateOfViolation: FieldModel.initialize<FieldType.String>({ title: "Date of Violation", type: FieldType.String }),
                    timeOfViolation: FieldModel.initialize<FieldType.String>({ title: "Time of Viol.", type: FieldType.String }),
                    scPoints: FieldModel.initialize<FieldType.String>({ title: "SC Points", type: FieldType.String }),
                    bloodAlcoholLevel: FieldModel.initialize<FieldType.String>({ title: "B.A. Level", type: FieldType.String })
                }
            }
        );
    }
} 