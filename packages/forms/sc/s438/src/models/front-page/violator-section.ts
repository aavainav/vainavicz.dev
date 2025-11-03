import { 
    FieldModel, 
    FieldType, 
    RequiredFieldRule, 
    ISection,
    SectionModel } from "@forms/core";

export interface IViolatorSection extends ISection {
}

export class ViolatorSectionModel extends SectionModel implements IViolatorSection {
    constructor(section: IViolatorSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.violatorSection";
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

    get driverLicenseState(): FieldModel<FieldType.String> {
        return this.fields.driverLicenseState as FieldModel<FieldType.String>;
    }

    get driverLicenseNumber(): FieldModel<FieldType.String> {
        return this.fields.driverLicenseNumber as FieldModel<FieldType.String>;
    }

    get driverLicenseClass(): FieldModel<FieldType.String> {
        return this.fields.driverLicenseClass as FieldModel<FieldType.String>;
    }

    get commercialDriverLicenseYes(): FieldModel<FieldType.Boolean> {
        return this.fields.commercialDriverLicenseYes as FieldModel<FieldType.Boolean>;
    }

    get commercialDriverLicenseNo(): FieldModel<FieldType.Boolean> {
        return this.fields.commercialDriverLicenseNo as FieldModel<FieldType.Boolean>;
    }

    get race(): FieldModel<FieldType.Dropdown> {
        return this.fields.race as FieldModel<FieldType.Dropdown>;
    }

    get sex(): FieldModel<FieldType.Dropdown> {
        return this.fields.sex as FieldModel<FieldType.Dropdown>;
    }

    get dateOfBirth(): FieldModel<FieldType.String> {
        return this.fields.dateOfBirth as FieldModel<FieldType.String>;
    }

    get height(): FieldModel<FieldType.String> {
        return this.fields.height as FieldModel<FieldType.String>;
    }

    get weight(): FieldModel<FieldType.String> {
        return this.fields.weight as FieldModel<FieldType.String>;
    }

    get hairColor(): FieldModel<FieldType.String> {
        return this.fields.hairColor as FieldModel<FieldType.String>;
    }

    get eyeColor(): FieldModel<FieldType.String> {
        return this.fields.eyeColor as FieldModel<FieldType.String>;
    }

    static create(title: string): ViolatorSectionModel {
        return SectionModel.initialize<ViolatorSectionModel>(
            ViolatorSectionModel,
            {
                title, 
                fields: {
                    firstName: FieldModel.initialize<FieldType.String>({ title: "First Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] }),
                    middleName: FieldModel.initialize<FieldType.String>({ title: "Middle Name", type: FieldType.String }),
                    lastName: FieldModel.initialize<FieldType.String>({ title: "Last Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] }),
                    streetAddress: FieldModel.initialize<FieldType.String>({ title: "Street Address", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "City", type: FieldType.String }),
                    state: FieldModel.initialize<FieldType.String>({ title: "State", type: FieldType.String }),
                    zipCode: FieldModel.initialize<FieldType.String>({ title: "Zip Code", type: FieldType.String }),
                    driverLicenseState: FieldModel.initialize<FieldType.String>({ title: "DL State", type: FieldType.String }),
                    driverLicenseNumber: FieldModel.initialize<FieldType.String>({ title: "Driver's License No.", type: FieldType.String }),
                    driverLicenseClass: FieldModel.initialize<FieldType.String>({ title: "Class", type: FieldType.String }),
                    commercialDriverLicenseYes: FieldModel.initialize<FieldType.Boolean>({ title: "Yes", type: FieldType.Boolean }),
                    commercialDriverLicenseNo: FieldModel.initialize<FieldType.Boolean>({ title: "No", type: FieldType.Boolean }),
                    race: FieldModel.initialize<FieldType.Dropdown>({
                        title: "Race", 
                        type: FieldType.Dropdown,
                        rules: [ new RequiredFieldRule() ], 
                        childDropdownId: undefined, 
                        dropdownItems: [
                            { code: "A", description: "Asian" },
                            { code: "B", description: "Black or African American" },
                            { code: "I", description: "American Indian or Alaska Native" },
                            { code: "P", description: "Native Hawaiian or Other Pacific Islander" },
                            { code: "W", description: "White" },
                            { code: "U", description: "Unknown" }
                        ]
                    }),
                    sex: FieldModel.initialize<FieldType.Dropdown>({
                        title: "Sex", 
                        type: FieldType.Dropdown,
                        rules: [ new RequiredFieldRule() ], 
                        childDropdownId: undefined, 
                        dropdownItems: [
                            { code: "F", description: "Female" },
                            { code: "M", description: "Male" },
                            { code: "U", description: "Unknown" }
                        ]
                    }),
                    dateOfBirth: FieldModel.initialize<FieldType.String>({ title: "Birth Date", type: FieldType.String }),
                    height: FieldModel.initialize<FieldType.String>({ title: "Hgt.", type: FieldType.String }),
                    weight: FieldModel.initialize<FieldType.String>({ title: "Wgt.", type: FieldType.String }),
                    hairColor: FieldModel.initialize<FieldType.String>({ title: "Hair", type: FieldType.String }),
                    eyeColor: FieldModel.initialize<FieldType.String>({ title: "Eyes", type: FieldType.String })
                }
            }
        );
    }
} 