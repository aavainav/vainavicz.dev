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
                id: crypto.randomUUID(), 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>("firstName", "First Name", FieldType.String),
                    FieldModel.initialize<FieldType.String>("lastName", "Last Name", FieldType.String),
                    FieldModel.initialize<FieldType.String>("dateOfBirth", "Date of Birth", FieldType.String),
                    FieldModel.initialize<FieldType.Dropdown>(
                        "race", 
                        "Race", 
                        FieldType.Dropdown,
                        [ new RequiredFieldRule() ], 
                        undefined, 
                        [
                            { code: "A", description: "Asian" },
                            { code: "B", description: "Black or African American" },
                            { code: "I", description: "American Indian or Alaska Native" },
                            { code: "P", description: "Native Hawaiian or Other Pacific Islander" },
                            { code: "W", description: "White" },
                            { code: "U", description: "Unknown" }
                        ]
                    )
                ] 
            }
        );
    }
} 