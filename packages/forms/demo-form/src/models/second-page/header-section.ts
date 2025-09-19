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
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "agencyOri", title: "Agency Ori", type: FieldType.String, rules: [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ] }),
                    FieldModel.initialize<FieldType.String>({ name: "agencyName", title: "Agency Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] })
                ] 
            }
        );
    }
}
