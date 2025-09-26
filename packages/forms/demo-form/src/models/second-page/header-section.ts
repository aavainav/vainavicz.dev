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

    get agencyOri(): FieldModel<FieldType.String> {
        return this.fields["agencyOri"] as FieldModel<FieldType.String>;
    }

    get agencyName(): FieldModel<FieldType.String> {
        return this.fields["agencyName"] as FieldModel<FieldType.String>;
    }

    static create(title: string): HeaderSectionModel {
        return SectionModel.initialize<HeaderSectionModel>(
            HeaderSectionModel,
            { 
                title, 
                fields: {
                    agencyOri: FieldModel.initialize<FieldType.String>({ title: "Agency Ori", type: FieldType.String, rules: [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ] }),
                    agencyName: FieldModel.initialize<FieldType.String>({ title: "Agency Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] })
                } 
            }
        );
    }
}
