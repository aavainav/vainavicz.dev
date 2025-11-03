import { 
    ISection,
    BooleanFieldModel,
    FieldDefinition,
    FormModel, 
    NumberFieldModel, 
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IOwnerSection extends ISection {
}

export interface IOwnerSectionModel extends IOwnerSection {
}

/**
 * Represents the model for the owner section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IOwnerSectionModel` interface.
 * It provides field definitions for various owner-related data.
 *
 * @extends SectionModel
 * @implements IOwnerSectionModel
 */
export class OwnerSectionModel extends SectionModel implements IOwnerSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");

    get firstName(): FieldModel<FieldType.String> {
        return this.fields.firstName as FieldModel<FieldType.String>;
    }

    get middleName(): FieldModel<FieldType.String> {
        return this.fields.middleName as FieldModel<FieldType.String>;
    }

    get lastName(): FieldModel<FieldType.String> {
        return this.fields.lastName as FieldModel<FieldType.String>;
    }

    get streetAddress(): FieldModel<FieldType.String> {
        return this.fields.streetAddress as FieldModel<FieldType.String>;
    }

    get city(): FieldModel<FieldType.String> {
        return this.fields.city as FieldModel<FieldType.String>;
    }

    get state(): FieldModel<FieldType.String> {
        return this.fields.state as FieldModel<FieldType.String>;
    }

    get zipCode(): FieldModel<FieldType.String> {
        return this.fields.zipCode as FieldModel<FieldType.String>;
    }

    static create(title: string): OwnerSectionModel {
        return SectionModel.initialize<OwnerSectionModel>(
            OwnerSectionModel,
            {
                title,
                fields: {
                    firstName: FieldModel.initialize<FieldType.String>({ title: "Vehicle Owner First Name", type: FieldType.String }),
                    middleName: FieldModel.initialize<FieldType.String>({ title: "Middle Name", type: FieldType.String }),
                    lastName: FieldModel.initialize<FieldType.String>({ title: "Last Name", type: FieldType.String }),
                    streetAddress: FieldModel.initialize<FieldType.String>({ title: "Owner Street", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "City", type: FieldType.String }),
                    state: FieldModel.initialize<FieldType.String>({ title: "State", type: FieldType.String }),
                    zipCode: FieldModel.initialize<FieldType.String>({ title: "Zip Code", type: FieldType.String })
                }
            }
        );
    }
} 