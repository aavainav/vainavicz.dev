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

    static create(name: string, title: string): CourtSectionModel {
        return SectionModel.initialize<CourtSectionModel>(
            CourtSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "courtName", title: "Name of Trial Court", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "streetAddress", title: "Street", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "dateOfTrial", title: "Date of Trial", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "timeOfTrial", title: "Time of Trial", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "city", title: "City", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "state", title: "State", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "zip", title: "Zip Code", type: FieldType.String })
                ] 
            }
        );
    }
} 