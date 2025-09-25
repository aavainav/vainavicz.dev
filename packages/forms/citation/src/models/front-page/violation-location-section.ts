import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IViolationLocationSection extends ISection {
}

export class ViolationLocationSectionModel extends SectionModel implements IViolationLocationSection {
    constructor(section: IViolationLocationSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.violationLocationSection";
    }

    static create(name: string, title: string): ViolationLocationSectionModel {
        return SectionModel.initialize<ViolationLocationSectionModel>(
            ViolationLocationSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "location", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "county", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "latitude", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "longitude", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "city", title: "", type: FieldType.String })
                ] 
            }
        );
    }
} 