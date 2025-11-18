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
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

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

    /**
     * Retrieves the license number field model.
     *
     * @returns {StringFieldModel} The model representing the license number field.
     */
    public getLicenseNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.licenseNumber);
    }

    /**
     * Retrieves the license state field model.
     *
     * @returns {StringFieldModel} The model representing the license state field.
     */
    public getLicenseState(): StringFieldModel {
        return this.get<StringFieldModel>(this.licenseState);
    }

    /**
     * Retrieves the make field model.
     *
     * @returns {StringFieldModel} The model representing the make field.
     */
    public getMake(): StringFieldModel {
        return this.get<StringFieldModel>(this.make);
    }

    /**
     * Retrieves the year field model.
     *
     * @returns {NumberFieldModel} The model representing the year field.
     */
    public getYear(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.year);
    }

    /**
     * Retrieves the auto field model.
     *
     * @returns {BooleanFieldModel} The model representing the auto field.
     */
    public getAuto(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.auto);
    }

    /**
     * Retrieves the bicycle field model.
     *
     * @returns {BooleanFieldModel} The model representing the bicycle field.
     */
    public getBicycle(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.bicycle);
    }

    /**
     * Retrieves the combination field model.
     *
     * @returns {BooleanFieldModel} The model representing the combination field.
     */
    public getCombination(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.combination);
    }

    /**
     * Retrieves the commercial field model.
     *
     * @returns {BooleanFieldModel} The model representing the commercial field.
     */
    public getCommercial(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.commercial);
    }

    /**
     * Retrieves the hazardous materials field model.
     *
     * @returns {BooleanFieldModel} The model representing the hazardous materials field.
     */
    public getHazardousMaterials(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.hazardousMaterials);
    }

    /**
     * Retrieves the moped field model.
     *
     * @returns {BooleanFieldModel} The model representing the moped field.
     */
    public getMoped(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.moped);
    }

    /**
     * Retrieves the motorcycle field model.
     *
     * @returns {BooleanFieldModel} The model representing the motorcycle field.
     */
    public getMotorcycle(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.motorcycle);
    }

    /**
     * Retrieves the pedestrian field model.
     *
     * @returns {BooleanFieldModel} The model representing the pedestrian field.
     */
    public getPedestrian(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.pedestrian);
    }

    /**
     * Retrieves the other field model.
     *
     * @returns {BooleanFieldModel} The model representing the other field.
     */
    public getOther(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.other);
    }
} 