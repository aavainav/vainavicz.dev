import { ISection, SectionModel } from "@forms/core";

export interface IVehicleSection extends ISection {
}

export class VehicleSectionModel extends SectionModel implements IVehicleSection {
    constructor(section: IVehicleSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.vehicleSection";
    }
} 