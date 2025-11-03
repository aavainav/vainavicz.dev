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

    get streetAddress(): FieldModel<FieldType.String> {
        return this.fields.streetAddress as FieldModel<FieldType.String>;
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

    static create(title: string): OwnerSectionModel {
        return SectionModel.initialize<OwnerSectionModel>(
            OwnerSectionModel,
            {
                title,
                fields: {
                    firstName: FieldModel.initialize<FieldType.String>({ title: "Vehicle Owner First Name", type: FieldType.String }),
                    middleName: FieldModel.initialize<FieldType.String>({ title: "Middle Name", type: FieldType.String }),
                    lastName: FieldModel.initialize<FieldType.String>({ title: "Last Name", type: FieldType.String }),
                    streetAddress: FieldModel.initialize<FieldType.String>({ title: "Owner Street", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "City", type: FieldType.String }),
                    state: FieldModel.initialize<FieldType.String>({ title: "State", type: FieldType.String }),
                    zipCode: FieldModel.initialize<FieldType.String>({ title: "Zip Code", type: FieldType.String })
                }
            }
        );
    }
} 