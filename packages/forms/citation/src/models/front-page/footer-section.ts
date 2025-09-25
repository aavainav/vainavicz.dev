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

    static create(name: string, title: string): FooterSectionModel {
        return SectionModel.initialize<FooterSectionModel>(
            FooterSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String })
                ] 
            }
        );
    }
} 