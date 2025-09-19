import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IVehicleSection extends ISection {
}

export class VehicleSectionModel extends SectionModel implements IVehicleSection {
    constructor(section: IVehicleSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.vehicleSection";
    }

    static create(name: string, title: string): VehicleSectionModel {
        return SectionModel.initialize<VehicleSectionModel>(
            VehicleSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.Dropdown>({
                        name: "vehicleModel", 
                        title: "Vehicle Model", 
                        type: FieldType.Dropdown,
                        rules: [],
                        childDropdownId: undefined,
                        dropdownItems: [
                            { code: "1", description: "Model 1", parentCode: "1" },
                            { code: "2", description: "Model 2", parentCode: "2" },
                            { code: "3", description: "Model 3", parentCode: "3" }
                        ]
                    }),
                    FieldModel.initialize<FieldType.Dropdown>({
                        name: "vehicleMake", 
                        title: "Vehicle Make", 
                        type: FieldType.Dropdown,
                        rules: [],
                        // TODO: fix setting parent ids.
                        childDropdownId: undefined,
                        dropdownItems: [
                            { code: "1", description: "Make 1" },
                            { code: "2", description: "Make 2" },
                            { code: "3", description: "Make 3" }
                        ]
                    })
                ] 
            }
        );
    }
} 