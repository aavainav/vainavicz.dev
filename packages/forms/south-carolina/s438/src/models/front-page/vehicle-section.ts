import { 
    ISection, 
    BooleanFieldModel,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    FieldDefinition, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IVehicleSection extends ISection {
}

export interface IVehicleSectionModel extends IVehicleSection {
}

/**
 * Represents the model for the vehicle section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IVehicleSectionModel` interface.
 * It provides field definitions for various vehicle-related data.
 *
 * @extends SectionModel
 * @implements IVehicleSectionModel
 */
export class VehicleSectionModel extends SectionModel implements IVehicleSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    private readonly licenseNumber: FieldDefinition<StringFieldModel> = this.schema.vehicleLicenseNumberField;
    private readonly licenseState: FieldDefinition<StringFieldModel> = this.schema.vehicleLicenseStateField;
    private readonly make: FieldDefinition<StringFieldModel> = this.schema.vehicleMakeField;
    private readonly year: FieldDefinition<NumberFieldModel> = this.schema.vehicleYearField;
    private readonly auto: FieldDefinition<BooleanFieldModel> = this.schema.vehicleAutoField;
    private readonly bicycle: FieldDefinition<BooleanFieldModel> = this.schema.vehicleBicycleField;
    private readonly combination: FieldDefinition<BooleanFieldModel> = this.schema.vehicleCombinationField;
    private readonly commercial: FieldDefinition<BooleanFieldModel> = this.schema.vehicleCommercialVehicleField;
    private readonly hazardousMaterials: FieldDefinition<BooleanFieldModel> = this.schema.vehicleHazardousMaterialsField;
    private readonly moped: FieldDefinition<BooleanFieldModel> = this.schema.vehicleMopedField;
    private readonly motorcycle: FieldDefinition<BooleanFieldModel> = this.schema.vehicleMotorcycleField;
    private readonly pedestrian: FieldDefinition<BooleanFieldModel> = this.schema.vehiclePedestrianField;
    private readonly other: FieldDefinition<BooleanFieldModel> = this.schema.vehicleOtherField;
} 