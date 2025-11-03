import { 
    ISection,
    BooleanFieldModel,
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
 * Represents the model for the court section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `ICourtSectionModel` interface.
 * It provides field definitions for various court-related data.
 *
 * @extends SectionModel
 * @implements ICourtSectionModel
 */
export class CourtSectionModel extends SectionModel implements ICourtSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    get path(): string {
        return "demoForm.pages.firstPage.sections.courtSection";
    }

    get courtName(): FieldModel<FieldType.String> {
        return this.fields.courtName as FieldModel<FieldType.String>;
    }

    get streetAddress(): FieldModel<FieldType.String> {
        return this.fields.streetAddress as FieldModel<FieldType.String>;
    }

    get dateOfTrial(): FieldModel<FieldType.String> {
        return this.fields.dateOfTrial as FieldModel<FieldType.String>;
    }

    get timeOfTrial(): FieldModel<FieldType.String> {
        return this.fields.timeOfTrial as FieldModel<FieldType.String>;
    }

    get city(): FieldModel<FieldType.String> {
        return this.fields.city as FieldModel<FieldType.String>;
    }

    get state(): FieldModel<FieldType.String> {
        return this.fields.state as FieldModel<FieldType.String>;
    }

    get zipCode(): FieldModel<FieldType.String> {
        return this.fields.zipCode as FieldModel<FieldType.String>;
    }

    static create(title: string): CourtSectionModel {
        return SectionModel.initialize<CourtSectionModel>(
            CourtSectionModel,
            {
                title,
                fields: {
                    courtName: FieldModel.initialize<FieldType.String>({ title: "Name of Trial Court", type: FieldType.String }),
                    streetAddress: FieldModel.initialize<FieldType.String>({ title: "Street", type: FieldType.String }),
                    dateOfTrial: FieldModel.initialize<FieldType.String>({ title: "Date of Trial", type: FieldType.String }),
                    timeOfTrial: FieldModel.initialize<FieldType.String>({ title: "Time of Trial", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "City", type: FieldType.String }),
                    state: FieldModel.initialize<FieldType.String>({ title: "State", type: FieldType.String }),
                    zipCode: FieldModel.initialize<FieldType.String>({ title: "Zip Code", type: FieldType.String })
                }
            }
        );
    }
} 