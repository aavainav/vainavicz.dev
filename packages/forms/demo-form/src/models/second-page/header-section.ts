import { 
    FieldModel, 
    FieldType,  
    MaxLengthFieldRule, 
    RequiredFieldRule, 
    ISection,
    SectionModel } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export class HeaderSectionModel extends SectionModel {
    constructor(section: IHeaderSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.secondPage.sections.headerSection";
    }

    static create(name: string, title: string): HeaderSectionModel {
        return SectionModel.initialize<HeaderSectionModel>(
            HeaderSectionModel,
            { 
                id: crypto.randomUUID(), 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>("agencyOri", "Agency Ori", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ]),
                    FieldModel.initialize<FieldType.String>("agencyName", "Agency Name", FieldType.String, [ new RequiredFieldRule() ])
                ] 
            }
        );
    }
}
