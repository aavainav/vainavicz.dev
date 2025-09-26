import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel, 
    RequiredFieldRule,
    RuleViolationSeverity } from "@forms/core";

export interface IVehicleSection extends ISection {
}

export class VehicleSectionModel extends SectionModel implements IVehicleSection {
    constructor(section: IVehicleSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.vehicleSection";
    }

    get vehicleModel(): FieldModel<FieldType.Dropdown> {
        return this.fields.vehicleModel as FieldModel<FieldType.Dropdown>;
    }

    get vehicleMake(): FieldModel<FieldType.Dropdown> {
        return this.fields.vehicleMake as FieldModel<FieldType.Dropdown>;
    }

    static create(title: string): VehicleSectionModel {
        const vehicleModelField = FieldModel.initialize<FieldType.Dropdown>({
            title: "Vehicle Model", 
            type: FieldType.Dropdown,
            rules: [],
            childDropdownId: undefined,
            dropdownItems: [
                { code: "1", description: "Model 1", parentCode: "1" },
                { code: "2", description: "Model 2", parentCode: "2" },
                { code: "3", description: "Model 3", parentCode: "3" }
            ]
        });

        const vehicleMakeField = FieldModel.initialize<FieldType.Dropdown>({
            title: "Vehicle Make", 
            type: FieldType.Dropdown,
            rules: [
                new RequiredFieldRule("This field is missing their value.", RuleViolationSeverity.Warning),
            ],
            // TODO: fix setting parent ids.
            childDropdownId: vehicleModelField.id,
            dropdownItems: [
                { code: "1", description: "Make 1" },
                { code: "2", description: "Make 2" },
                { code: "3", description: "Make 3" }
            ]
        })

        return SectionModel.initialize<VehicleSectionModel>(
            VehicleSectionModel,
            { 
                title, 
                fields: {
                    vehicleModelField, 
                    vehicleMakeField
                } 
            }
        );
    }
} 