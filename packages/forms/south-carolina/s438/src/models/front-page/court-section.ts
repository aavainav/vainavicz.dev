import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface ICourtSection extends ISection {
}

export class CourtSectionModel extends SectionModel implements ICourtSection {
    constructor(section: ICourtSection) {
        super(section);
    }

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