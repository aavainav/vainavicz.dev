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

    get vehicleField() : FieldModel<FieldType.String> | undefined {
        return this.fields.find(field => field.name === 'vehicle') as FieldModel<FieldType.String> | undefined;
    }

    static create(name: string, title: string): VehicleSectionModel {
        return SectionModel.initialize<VehicleSectionModel>(
            VehicleSectionModel,
            { 
                name, 
                title, 
                fields: [
                    FieldModel.initialize<FieldType.String>({ name: "vehicleLicenseNumber", title: "Veh. Lic. No.", type: FieldType.String }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleState", title: "State", type: FieldType.String }),
                    FieldModel.initialize<FieldType.Dropdown>({
                        name: "vehicleMake", 
                        title: "Make of Veh", 
                        type: FieldType.Dropdown,
                        rules: [],
                        // TODO: fix setting parent ids.
                        childDropdownId: undefined,
                        dropdownItems: [
                            { code: "1", description: "Make 1" },
                            { code: "2", description: "Make 2" },
                            { code: "3", description: "Make 3" }
                        ]
                    }),
                    FieldModel.initialize<FieldType.String>({ name: "vehicleYear", title: "Year", type: FieldType.String }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "sixteenPassengerVehicle", title: "16 Psgr. Veh.", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "auto", title: "Auto", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "bicycle", title: "Bicycle", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "combination", title: "Combination", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "commercialVehicle", title: "Commercial Vehicle", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "hazardousMaterials", title: "Hazardous Materials", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "moped", title: "Moped", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "motorcycle", title: "Motorcycle", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "pedestrian", title: "Pedestrian", type: FieldType.Boolean }),
                    FieldModel.initialize<FieldType.Boolean>({ name: "other", title: "Other", type: FieldType.Boolean })
                ] 
            }
        );
    }
} 