import { 
    ISection,
    BooleanFieldModel,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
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
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");
    
    get name(): FieldModel<FieldType.String> {
        return this.fields.name as FieldModel<FieldType.String>;
    }

    get rank(): FieldModel<FieldType.String> {
        return this.fields.rank as FieldModel<FieldType.String>;
    }

    get sccjaOfficerNumber(): FieldModel<FieldType.String> {
        return this.fields.sccjaOfficerNumber as FieldModel<FieldType.String>;
    }

    get bailDeposited(): FieldModel<FieldType.String> {
        return this.fields.bailDeposited as FieldModel<FieldType.String>;
    }

    get dateOfArrest(): FieldModel<FieldType.String> {
        return this.fields.dateOfArrest as FieldModel<FieldType.String>;
    }

    get bondAmountRequested(): FieldModel<FieldType.String> {
        return this.fields.bondAmountRequested as FieldModel<FieldType.String>;
    }

    static create(title: string): ArrestingOfficerSectionModel {
        return SectionModel.initialize<ArrestingOfficerSectionModel>(
            ArrestingOfficerSectionModel,
            { 
                title, 
                fields: {
                    name: FieldModel.initialize<FieldType.String>({ title: "Name and Rank of Arresting Officer", type: FieldType.String }),
                    rank: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String }),
                    sccjaOfficerNumber: FieldModel.initialize<FieldType.String>({ title: "SCCJA Officer Number", type: FieldType.String }),
                    bailDeposited: FieldModel.initialize<FieldType.String>({ title: "Bail Deposited", type: FieldType.String }),
                    dateOfArrest: FieldModel.initialize<FieldType.String>({ title: "Date of Arrest", type: FieldType.String }),
                    bondAmountRequested: FieldModel.initialize<FieldType.String>({ title: "Bond Amount Requested", type: FieldType.String })
                }
            }
        );
    }
} 