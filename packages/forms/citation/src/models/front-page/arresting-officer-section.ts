import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IArrestingOfficerSection extends ISection {
}

export class ArrestingOfficerSectionModel extends SectionModel implements IArrestingOfficerSection {
    constructor(section: IArrestingOfficerSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.arrestingOfficerSection";
    }

    static create(name: string, title: string): ArrestingOfficerSectionModel {
        return SectionModel.initialize<ArrestingOfficerSectionModel>(
            ArrestingOfficerSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String })
                ] 
            }
        );
    }
} 