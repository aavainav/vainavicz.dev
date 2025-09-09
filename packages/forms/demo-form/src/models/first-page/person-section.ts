import { FieldModel, FieldType, ISection, SectionModel } from "@forms/core";

export interface IPersonSection extends ISection {
}

export class PersonSectionModel extends SectionModel {
    constructor(section: IPersonSection) {
        super(section);
    }

    static initialize(title: string, parentId: string | null): PersonSectionModel{
        let personSection = SectionModel.initialize(title, parentId);
        return new PersonSectionModel({
            ...personSection,
            fields: {
                "firstName": FieldModel.initialize("First Name", FieldType.String, personSection.id),
                "lastName": FieldModel.initialize("Last Name", FieldType.String, personSection.id),
                "age": FieldModel.initialize("Age", FieldType.Number, personSection.id),
                "dateOfBirth": FieldModel.initialize("Date of Birth", FieldType.String, personSection.id),
                "height": FieldModel.initialize("Height", FieldType.Number, personSection.id),
                "weight": FieldModel.initialize("Weight", FieldType.Number, personSection.id)
            }
        });
    }
} 