import { ISection, FieldDefinition, FormModel, NumberFieldModel, SectionModel, StringFieldModel } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";

export interface IVehicleSection extends ISection {
}

export interface IVehicleSectionModel extends IVehicleSection {
}

/**
 * Represents the model for the vehicle section of the first page in the demo form.
 * This class extends the `SectionModel` and implements the `IVehicleSectionModel` interface.
 * It provides field definitions for various vehicle-related data.
 *
 * @extends SectionModel
 * @implements IVehicleSectionModel
 */
export class VehicleSectionModel extends SectionModel implements IVehicleSectionModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>(DemoFormSchema.symbol);

    private readonly vehicleMake: FieldDefinition<StringFieldModel> = this.schema.vehicleMakeField;
    private readonly vehicleModel: FieldDefinition<StringFieldModel> = this.schema.vehicleModelField;
    private readonly vehicleYear: FieldDefinition<NumberFieldModel> = this.schema.vehicleYearField;
    private readonly vehicleVin: FieldDefinition<StringFieldModel> = this.schema.vehicleVinField;
    private readonly vehicleLicensePlate: FieldDefinition<StringFieldModel> = this.schema.vehicleLicensePlateField;
    private readonly vehicleColor: FieldDefinition<StringFieldModel> = this.schema.vehicleColorField;

    /**
     * Retrieves the agency name as a `StringFieldModel`.
     * 
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the vehicle make.
     */
    public getVehicleMake(): StringFieldModel {
        return this.get<StringFieldModel>(this.vehicleMake);
    }

    /**
     * Retrieves the vehicle model as a `StringFieldModel`.
     * 
     * @return {StringFieldModel} The `StringFieldModel` instance representing the vehicle model.
     */
    public getVehicleModel(): StringFieldModel {
        return this.get<StringFieldModel>(this.vehicleModel);
    }

    /**
     * Retrieves the vehicle year as a `NumberFieldModel`.
     * 
     * @return {NumberFieldModel} The `NumberFieldModel` instance representing the vehicle year.
     */
    public getVehicleYear(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.vehicleYear);
    }

    /**
     * Retrieves the vehicle VIN as a `StringFieldModel`.
     * 
     * @return {StringFieldModel} The `StringFieldModel` instance representing the vehicle VIN.
     */
    public getVehicleVin(): StringFieldModel {
        return this.get<StringFieldModel>(this.vehicleVin);
    }

    /**
     * Retrieves the vehicle license plate as a `StringFieldModel`.
     * 
     * @return {StringFieldModel} The `StringFieldModel` instance representing the vehicle license plate.
     */
    public getVehicleLicensePlate(): StringFieldModel {
        return this.get<StringFieldModel>(this.vehicleLicensePlate);
    }

    /**
     * Retrieves the vehicle color as a `StringFieldModel`.
     * 
     * @return {StringFieldModel} The `StringFieldModel` instance representing the vehicle color.
     */
    public getVehicleColor(): StringFieldModel {
        return this.get<StringFieldModel>(this.vehicleColor);
    }
}