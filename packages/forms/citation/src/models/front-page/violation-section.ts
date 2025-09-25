import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IViolationSection extends ISection {
}

export class ViolationSectionModel extends SectionModel implements IViolationSection {
    constructor(section: IViolationSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.violationSection";
    }

    static create(name: string, title: string): ViolationSectionModel {
        return SectionModel.initialize<ViolationSectionModel>(
            ViolationSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "sectionNumber", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "violation", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "courtAppearanceRequiredYes", title: "", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "courtAppearanceRequiredNo", title: "", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.String>({ name: "dateOfViolation", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "timeOfViolation", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "scPoints", title: "", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "bloodAlcoholLevel", title: "", type: FieldType.String })
                ] 
            }
        );
    }
} 