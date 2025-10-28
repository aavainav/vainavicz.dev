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
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>("demo-form-schema");

    private readonly agencyName: FieldDefinition<StringFieldModel> = this.schema.agencyNameField;
    private readonly agencyOri: FieldDefinition<StringFieldModel> = this.schema.agencyOriField;
    private readonly agencyCode: FieldDefinition<NumberFieldModel> = this.schema.agencyCodeField;
    private readonly agencyAddress: FieldDefinition<StringFieldModel> = this.schema.agencyAddressField;

    /**
     * Retrieves the agency name as a `StringFieldModel`.
     *
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the agency name.
     */
    public getAgencyName(): StringFieldModel {
        return this.get<StringFieldModel>(this.agencyName);
    }
}