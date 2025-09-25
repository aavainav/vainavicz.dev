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

    static create(name: string, title: string): ArrestingOfficerSectionModel {
        return SectionModel.initialize<ArrestingOfficerSectionModel>(
            ArrestingOfficerSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "name", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "rank", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "sccjaOfficerNumber", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "bailDeposited", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "dateOfArrest", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "bondAmountRequested", title: "", type: FieldType.String })
                ] 
            }
        );
    }
} 