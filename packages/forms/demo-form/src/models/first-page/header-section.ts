import { 
    FieldModel, 
    FieldType,  
    MaxLengthFieldRule, 
    RequiredFieldRule, 
    ISection,
    SectionModel } from "@forms/core";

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
                id: crypto.randomUUID(), 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>("agencyOri", "Agency Ori", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ]),
                    FieldModel.initialize<FieldType.String>("agencyName", "Agency Name", FieldType.String, [ new RequiredFieldRule() ]),
                    FieldModel.initialize<FieldType.String>("location", "Location", FieldType.String),
                    FieldModel.initialize<FieldType.Boolean>("township", "Township", FieldType.Boolean, [ new RequiredFieldRule() ]),
                    FieldModel.initialize<FieldType.Boolean>("county", "County", FieldType.Boolean),
                    FieldModel.initialize<FieldType.Boolean>("city", "City", FieldType.Boolean),
                ] 
            }
        );
    }
}