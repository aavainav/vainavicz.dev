import { FieldDropdownModel, ISection, SectionModel } from "@forms/core";

export interface IVehicleSection extends ISection {
}

export class VehicleSectionModel extends SectionModel {
    constructor(section: IVehicleSection) {
        super(section);
    }

    static initialize(title: string, parentId: string | null): VehicleSectionModel {
        let vehicleSection = SectionModel.initialize(title, parentId);
        return new VehicleSectionModel({
            ...vehicleSection,
            fields: {
                // TODO: Load options from API
                "vehicleMake": FieldDropdownModel.initializeDropdown("Vehicle Make", vehicleSection.id, undefined, [
                    { label: "Make 1", value: "make1" },
                    { label: "Make 2", value: "make2" },
                    { label: "Make 3", value: "make3" }
                ]),
                "vehicleModel": FieldDropdownModel.initializeDropdown("Vehicle Model", vehicleSection.id, undefined, [
                    { label: "Model 1", value: "model1" },
                    { label: "Model 2", value: "model2" },
                    { label: "Model 3", value: "model3" }
                ])
            }
        });
    }
} 