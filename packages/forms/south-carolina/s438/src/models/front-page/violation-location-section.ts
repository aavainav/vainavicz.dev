import { 
    ISection,
    BooleanFieldModel,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IViolationLocationSection extends ISection {
}

export interface IViolationLocationSectionModel extends IViolationLocationSection {
}

/**
 * Represents the model for the violation location section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolationLocationSectionModel` interface.
 * It provides field definitions for various violation location-related data.
 *
 * @extends SectionModel
 * @implements IViolationLocationSectionModel
 */
export class ViolationLocationSectionModel extends SectionModel implements IViolationLocationSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    get location(): FieldModel<FieldType.String> {
        return this.fields.location as FieldModel<FieldType.String>;
    }

    get county(): FieldModel<FieldType.String> {
        return this.fields.county as FieldModel<FieldType.String>;
    }

    get latitude(): FieldModel<FieldType.String> {
        return this.fields.latitude as FieldModel<FieldType.String>;
    }

    get longitude(): FieldModel<FieldType.String> {
        return this.fields.longitude as FieldModel<FieldType.String>;
    }

    get city(): FieldModel<FieldType.String> {
        return this.fields.city as FieldModel<FieldType.String>;
    }

    static create(title: string): ViolationLocationSectionModel {
        return SectionModel.initialize<ViolationLocationSectionModel>(
            ViolationLocationSectionModel,
            {
                title,
                fields: {
                    location: FieldModel.initialize<FieldType.String>({ title: "Violation Location", type: FieldType.String }),
                    county: FieldModel.initialize<FieldType.String>({ title: "County", type: FieldType.String }),
                    latitude: FieldModel.initialize<FieldType.String>({ title: "Lat", type: FieldType.String }),
                    longitude: FieldModel.initialize<FieldType.String>({ title: "Long", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "City", type: FieldType.String })
                }
            }
        );
    }
} 