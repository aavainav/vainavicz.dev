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

    get firstName(): FieldModel<FieldType.String> {
        return this.fields.firstName as FieldModel<FieldType.String>;
    }

    get middleName(): FieldModel<FieldType.String> {
        return this.fields.middleName as FieldModel<FieldType.String>;
    }

    get lastName(): FieldModel<FieldType.String> {
        return this.fields.lastName as FieldModel<FieldType.String>;
    }

    get address(): FieldModel<FieldType.String> {
        return this.fields.address as FieldModel<FieldType.String>;
    }

    get city(): FieldModel<FieldType.String> {
        return this.fields.city as FieldModel<FieldType.String>;
    }

    get state(): FieldModel<FieldType.String> {
        return this.fields.state as FieldModel<FieldType.String>;
    }

    get zip(): FieldModel<FieldType.String> {
        return this.fields.zip as FieldModel<FieldType.String>;
    }

    static create(title: string): OwnerSectionModel {
        return SectionModel.initialize<OwnerSectionModel>(
            OwnerSectionModel,
            {
                title,
                fields: {
                    firstName: FieldModel.initialize<FieldType.String>({ title: "Owner Name", type: FieldType.String }),
                    middleName: FieldModel.initialize<FieldType.String>({ title: "Owner Middle Name", type: FieldType.String }),
                    lastName: FieldModel.initialize<FieldType.String>({ title: "Owner Last Name", type: FieldType.String }),
                    address: FieldModel.initialize<FieldType.String>({ title: "Owner Address", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "Owner City", type: FieldType.String }),
                    state: FieldModel.initialize<FieldType.String>({ title: "Owner State", type: FieldType.String }),
                    zip: FieldModel.initialize<FieldType.String>({ title: "Owner Zip", type: FieldType.String })
                }
            }
        );
    }
} 