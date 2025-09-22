import { 
    FieldModel, 
    FieldType,  
    MaxLengthFieldRule, 
    RequiredFieldRule, 
    ISection,
    SectionModel, 
    RuleViolationSeverity } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export class HeaderSectionModel extends SectionModel implements IHeaderSection {
    constructor(section: IHeaderSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.headerSection";
    }
    
    static create(name: string, title: string): HeaderSectionModel {
        return SectionModel.initialize<HeaderSectionModel>(
            HeaderSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "agencyOri", title: "Agency Ori", type: FieldType.String, rules: [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9, undefined, RuleViolationSeverity.Warning) ] }),
                    FieldModel.initialize<FieldType.String>({ name: "agencyName", title: "Agency Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] }),
                    FieldModel.initialize<FieldType.String>({ name: "location", title: "Location", type: FieldType.String }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "township", title: "Township", type: FieldType.Boolean, rules: [ new RequiredFieldRule() ] }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "county", title: "County", type: FieldType.Boolean, rules: [ new RequiredFieldRule("This field is missing a value.", RuleViolationSeverity.Warning) ] }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "city", title: "City", type: FieldType.Boolean }),
                ] 
            }
        );
    }
}