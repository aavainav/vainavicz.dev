import { ISection, NumberFieldModel, FormModel, SectionModel } from "@forms/core";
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

} 