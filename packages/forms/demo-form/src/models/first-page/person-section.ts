import { FieldModel, FieldType, ISection, SectionModel } from "@forms/core";

export interface IPersonSection extends ISection {
}

export class PersonSectionModel extends SectionModel {
    constructor(section: IPersonSection) {
        super(section);
    }

    static initialize(title: string): PersonSectionModel{
        let personSection = SectionModel.initialize(title);
        return new PersonSectionModel({
            ...personSection,
            fields: {
                "firstName": FieldModel.initialize("First Name", FieldType.String),
                "lastName": FieldModel.initialize("Last Name", FieldType.String),
                "age": FieldModel.initialize("Age", FieldType.Number),
                "dateOfBirth": FieldModel.initialize("Date of Birth", FieldType.String),
                "height": FieldModel.initialize("Height", FieldType.Number),
                "weight": FieldModel.initialize("Weight", FieldType.Number)
            }
        });
    }
} 