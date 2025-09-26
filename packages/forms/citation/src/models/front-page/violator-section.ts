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