import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IArrestingOfficerSection extends ISection {
}

export class ArrestingOfficerSectionModel extends SectionModel implements IArrestingOfficerSection {
    constructor(section: IArrestingOfficerSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.arrestingOfficerSection";
    }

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