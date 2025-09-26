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

    get firstName(): FieldModel<FieldType.String> {
        return this.fields["firstName"] as FieldModel<FieldType.String>;
    }

    get lastName(): FieldModel<FieldType.String> {
        return this.fields["lastName"] as FieldModel<FieldType.String>;
    }

    get dateOfBirth(): FieldModel<FieldType.String> {
        return this.fields["dateOfBirth"] as FieldModel<FieldType.String>;
    }

    get race(): FieldModel<FieldType.Dropdown> {
        return this.fields["race"] as FieldModel<FieldType.Dropdown>;
    }

    static create(title: string): PersonSectionModel {
        return SectionModel.initialize<PersonSectionModel>(
            PersonSectionModel,
            {
                title,
                fields: {
                    firstName: FieldModel.initialize<FieldType.String>({ title: "First Name", type: FieldType.String }),
                    lastName: FieldModel.initialize<FieldType.String>({ title: "Last Name", type: FieldType.String }),
                    dateOfBirth: FieldModel.initialize<FieldType.String>({ title: "Date of Birth", type: FieldType.String }),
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
                }
            }
        );
    }
} 