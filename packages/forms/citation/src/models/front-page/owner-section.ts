import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IOwnerSection extends ISection {
}

export class OwnerSectionModel extends SectionModel implements IOwnerSection {
    constructor(section: IOwnerSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.ownerSection";
    }

    static create(name: string, title: string): OwnerSectionModel {
        return SectionModel.initialize<OwnerSectionModel>(
            OwnerSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "ownerFirstName", title: "Owner Name", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "ownerMiddleName", title: "Owner Middle Name", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "ownerLastName", title: "Owner Last Name", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "ownerAddress", title: "Owner Address", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "ownerCity", title: "Owner City", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "ownerState", title: "Owner State", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "ownerZip", title: "Owner Zip", type: FieldType.String })
                ] 
            }
        );
    }
} 