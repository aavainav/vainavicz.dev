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

    static create(name: string, title: string): ViolatorSectionModel {
        return SectionModel.initialize<ViolatorSectionModel>(
            ViolatorSectionModel,
            {
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "firstName", title: "First Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] }),
                    FieldModel.initialize<FieldType.String>({ name: "middleName", title: "Middle Name", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "lastName", title: "Last Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] }),
                    FieldModel.initialize<FieldType.String>({ name: "streetAddress", title: "Street Address", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "city", title: "City", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "state", title: "State", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "zipCode", title: "Zip Code", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "driverLicenseState", title: "DL State", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "driverLicenseNumber", title: "Driver's License No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "driverLicenseNone", title: "None", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.String>({ name: "driverLicenseClass", title: "Class", type: FieldType.String }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "commercialDriverLicenseYes", title: "Yes", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "commercialDriverLicenseNo", title: "No", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Dropdown>({
                        name: "race",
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
                    FieldModel.initialize<FieldType.Dropdown>({
                        name: "sex",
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
                    FieldModel.initialize<FieldType.String>({ name: "dateOfBirth", title: "Birth Date", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "height", title: "Hgt.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "weight", title: "Wgt.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "hairColor", title: "Hair", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "eyeColor", title: "Eyes", type: FieldType.String }),
                ] 
            }
        );
    }
} 