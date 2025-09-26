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

    get vehicleLicenseNumber(): FieldModel<FieldType.String> {
        return this.fields.vehicleLicenseNumber as FieldModel<FieldType.String>;
    }

    get vehicleState(): FieldModel<FieldType.String> {
        return this.fields.vehicleState as FieldModel<FieldType.String>;
    }

    get vehicleMake(): FieldModel<FieldType.Dropdown> {
        return this.fields.vehicleMake as FieldModel<FieldType.Dropdown>;
    }

    get vehicleYear(): FieldModel<FieldType.String> {
        return this.fields.vehicleYear as FieldModel<FieldType.String>;
    }

    get sixteenPassengerVehicle(): FieldModel<FieldType.Boolean> {
        return this.fields.sixteenPassengerVehicle as FieldModel<FieldType.Boolean>;
    }

    get auto(): FieldModel<FieldType.Boolean> {
        return this.fields.auto as FieldModel<FieldType.Boolean>;
    }

    get bicycle(): FieldModel<FieldType.Boolean> {
        return this.fields.bicycle as FieldModel<FieldType.Boolean>;
    }

    get combination(): FieldModel<FieldType.Boolean> {
        return this.fields.combination as FieldModel<FieldType.Boolean>;
    }

    get commercialVehicle(): FieldModel<FieldType.Boolean> {
        return this.fields.commercialVehicle as FieldModel<FieldType.Boolean>;
    }

    get hazardousMaterials(): FieldModel<FieldType.Boolean> {
        return this.fields.hazardousMaterials as FieldModel<FieldType.Boolean>;
    }

    get moped(): FieldModel<FieldType.Boolean> {
        return this.fields.moped as FieldModel<FieldType.Boolean>;
    }

    get motorcycle(): FieldModel<FieldType.Boolean> {
        return this.fields.motorcycle as FieldModel<FieldType.Boolean>;
    }

    get pedestrian(): FieldModel<FieldType.Boolean> {
        return this.fields.pedestrian as FieldModel<FieldType.Boolean>;
    }

    get other(): FieldModel<FieldType.Boolean> {
        return this.fields.other as FieldModel<FieldType.Boolean>;
    }

    static create(title: string): VehicleSectionModel {
        return SectionModel.initialize<VehicleSectionModel>(
            VehicleSectionModel,
            { 
                title, 
                fields: {
                    vehicleLicenseNumber: FieldModel.initialize<FieldType.String>({ title: "Veh. Lic. No.", type: FieldType.String }),
                    vehicleState: FieldModel.initialize<FieldType.String>({ title: "State", type: FieldType.String }),
                    vehicleMake: FieldModel.initialize<FieldType.Dropdown>({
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
                    vehicleYear: FieldModel.initialize<FieldType.String>({ title: "Year", type: FieldType.String }),
                    sixteenPassengerVehicle: FieldModel.initialize<FieldType.Boolean>({ title: "16 Psgr. Veh.", type: FieldType.Boolean }),
                    auto: FieldModel.initialize<FieldType.Boolean>({ title: "Auto", type: FieldType.Boolean }),
                    bicycle: FieldModel.initialize<FieldType.Boolean>({ title: "Bicycle", type: FieldType.Boolean }),
                    combination: FieldModel.initialize<FieldType.Boolean>({ title: "Combination", type: FieldType.Boolean }),
                    commercialVehicle: FieldModel.initialize<FieldType.Boolean>({ title: "Commercial Vehicle", type: FieldType.Boolean }),
                    hazardousMaterials: FieldModel.initialize<FieldType.Boolean>({ title: "Hazardous Materials", type: FieldType.Boolean }),
                    moped: FieldModel.initialize<FieldType.Boolean>({ title: "Moped", type: FieldType.Boolean }),
                    motorcycle: FieldModel.initialize<FieldType.Boolean>({ title: "Motorcycle", type: FieldType.Boolean }),
                    pedestrian: FieldModel.initialize<FieldType.Boolean>({ title: "Pedestrian", type: FieldType.Boolean }),
                    other: FieldModel.initialize<FieldType.Boolean>({ title: "Other", type: FieldType.Boolean })
                }
            }
        );
    }
} 