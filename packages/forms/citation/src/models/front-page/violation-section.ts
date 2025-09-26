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
                    sectionNumber: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String }),
                    description: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String }),
                    courtAppearanceRequiredYes: FieldModel.initialize<FieldType.Boolean>({ title: "", type: FieldType.Boolean }),
                    courtAppearanceRequiredNo: FieldModel.initialize<FieldType.Boolean>({ title: "", type: FieldType.Boolean }),
                    dateOfViolation: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String }),
                    timeOfViolation: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String }),
                    scPoints: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String }),
                    bloodAlcoholLevel: FieldModel.initialize<FieldType.String>({ title: "", type: FieldType.String })
                }
            }
        );
    }
} 