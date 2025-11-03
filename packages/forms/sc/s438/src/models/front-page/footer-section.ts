import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IFooterSection extends ISection {
}

export class FooterSectionModel extends SectionModel implements IFooterSection {
    constructor(section: IFooterSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.footerSection";
    }

    get ticketNumber(): FieldModel<FieldType.String> {
        return this.fields.ticketNumber as FieldModel<FieldType.String>;
    }

    static create(title: string): FooterSectionModel {
        return SectionModel.initialize<FooterSectionModel>(
            FooterSectionModel,
            { 
                title, 
                fields: {
                    ticketNumber: FieldModel.initialize<FieldType.String>({ title: "Ticket #", type: FieldType.String })
                }
            }
        );
    }
} 