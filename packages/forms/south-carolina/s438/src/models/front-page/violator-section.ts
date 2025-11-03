import { ISection, NumberFieldModel, FormModel, SectionModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IViolatorSection extends ISection {
}

export interface IViolatorSectionModel extends IViolatorSection {
}

/**
 * Represents the model for the violator section of the first page in the s438 form.
 * This class extends the `SectionModel` and implements the `IViolatorSectionModel` interface.
 * It provides field definitions for various violator-related data.
 *
 * @extends SectionModel
 * @implements IViolatorSectionModel
 */
export class ViolatorSectionModel extends SectionModel implements IViolatorSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");
    
    private readonly firstName = this.schema.firstNameField;
    private readonly middleName = this.schema.middleNameField
} 