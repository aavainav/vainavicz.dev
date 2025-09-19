import { 
    FieldModel, 
    FieldType, 
    RequiredFieldRule, 
    ISection,
    SectionModel } from "@forms/core";

export interface IPersonSection extends ISection {
}

export class PersonSectionModel extends SectionModel implements IPersonSection {
    constructor(section: IPersonSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.personSection";
    }

    static create(name: string, title: string): PersonSectionModel {
        return SectionModel.initialize<PersonSectionModel>(
            PersonSectionModel,
            {
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "firstName", title: "First Name", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "lastName", title: "Last Name", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "dateOfBirth", title: "Date of Birth", type: FieldType.String }),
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
                ] 
            }
        );
    }
} 