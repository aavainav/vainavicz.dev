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

    get agencyOri(): FieldModel<FieldType.String> {
        return this.fields["agencyOri"] as FieldModel<FieldType.String>;
    }

    get agencyName(): FieldModel<FieldType.String> {
        return this.fields["agencyName"] as FieldModel<FieldType.String>;
    }

    get location(): FieldModel<FieldType.String> {
        return this.fields["location"] as FieldModel<FieldType.String>;
    }

    get township(): FieldModel<FieldType.Boolean> {
        return this.fields["township"] as FieldModel<FieldType.Boolean>;
    }

    get county(): FieldModel<FieldType.Boolean> {
        return this.fields["county"] as FieldModel<FieldType.Boolean>;
    }

    get city(): FieldModel<FieldType.Boolean> {
        return this.fields["city"] as FieldModel<FieldType.Boolean>;
    }
    
    static create(title: string): HeaderSectionModel {
        return SectionModel.initialize<HeaderSectionModel>(
            HeaderSectionModel,
            { 
                title, 
                fields: {
                    agencyOri: FieldModel.initialize<FieldType.String>({ title: "Agency Ori", type: FieldType.String, rules: [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9, undefined, RuleViolationSeverity.Warning) ] }),
                    agencyName: FieldModel.initialize<FieldType.String>({ title: "Agency Name", type: FieldType.String, rules: [ new RequiredFieldRule() ] }),
                    location: FieldModel.initialize<FieldType.String>({ title: "Location", type: FieldType.String }),
                    township: FieldModel.initialize<FieldType.Boolean>({ title: "Township", type: FieldType.Boolean, rules: [ new RequiredFieldRule() ] }),
                    county: FieldModel.initialize<FieldType.Boolean>({ title: "County", type: FieldType.Boolean, rules: [ new RequiredFieldRule("This field is missing a value.", RuleViolationSeverity.Warning) ] }),
                    city: FieldModel.initialize<FieldType.Boolean>({ title: "City", type: FieldType.Boolean }),
                }
            }
        );
    }
}