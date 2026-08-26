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

/** Represents the model for the vehicle section of the s438 form's front page. */
export class VehicleSectionModel extends SectionModel implements IVehicleSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    public readonly licenseNumber: FieldDefinition<StringFieldModel> = this.schema.vehicleLicenseNumberField;
    public readonly licenseState: FieldDefinition<StringFieldModel> = this.schema.vehicleLicenseStateField;
    public readonly make: FieldDefinition<StringFieldModel> = this.schema.vehicleMakeField;
    public readonly year: FieldDefinition<NumberFieldModel> = this.schema.vehicleYearField;
    public readonly auto: FieldDefinition<BooleanFieldModel> = this.schema.vehicleAutoField;
    public readonly bicycle: FieldDefinition<BooleanFieldModel> = this.schema.vehicleBicycleField;
    public readonly combination: FieldDefinition<BooleanFieldModel> = this.schema.vehicleCombinationField;
    public readonly commercial: FieldDefinition<BooleanFieldModel> = this.schema.vehicleCommercialVehicleField;
    public readonly hazardousMaterials: FieldDefinition<BooleanFieldModel> = this.schema.vehicleHazardousMaterialsField;
    public readonly moped: FieldDefinition<BooleanFieldModel> = this.schema.vehicleMopedField;
    public readonly motorcycle: FieldDefinition<BooleanFieldModel> = this.schema.vehicleMotorcycleField;
    public readonly pedestrian: FieldDefinition<BooleanFieldModel> = this.schema.vehiclePedestrianField;
    public readonly other: FieldDefinition<BooleanFieldModel> = this.schema.vehicleOtherField;

    /** Retrieves the license number field model. */
    public getLicenseNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.licenseNumber);
    }

    /** Retrieves the license state field model. */
    public getLicenseState(): StringFieldModel {
        return this.get<StringFieldModel>(this.licenseState);
    }

    /** Retrieves the make field model. */
    public getMake(): StringFieldModel {
        return this.get<StringFieldModel>(this.make);
    }

    /** Retrieves the year field model. */
    public getYear(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.year);
    }

    /** Retrieves the auto field model. */
    public getAuto(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.auto);
    }

    /** Retrieves the bicycle field model. */
    public getBicycle(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.bicycle);
    }

    /** Retrieves the combination field model. */
    public getCombination(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.combination);
    }

    /** Retrieves the commercial field model. */
    public getCommercial(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.commercial);
    }

    /** Retrieves the hazardous materials field model. */
    public getHazardousMaterials(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.hazardousMaterials);
    }

    /** Retrieves the moped field model. */
    public getMoped(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.moped);
    }

    /** Retrieves the motorcycle field model. */
    public getMotorcycle(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.motorcycle);
    }

    /** Retrieves the pedestrian field model. */
    public getPedestrian(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.pedestrian);
    }

    /** Retrieves the other field model. */
    public getOther(): BooleanFieldModel {
        return this.get<BooleanFieldModel>(this.other);
    }
} 