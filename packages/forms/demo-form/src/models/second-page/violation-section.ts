import { ISection, FieldDefinition, FormModel, SectionModel, StringFieldModel } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";

export interface IViolationSection extends ISection {
}

export interface IViolationSectionModel extends IViolationSection {
}

/**
 * Represents the model for the agency section of the second page in the demo form.
 * This class extends the `SectionModel` and implements the `IAgencySectionModel` interface.
 * It provides field definitions for various agency-related data.
 *
 * @extends SectionModel
 * @implements IViolationSectionModel
 */
export class ViolationSectionModel extends SectionModel implements IViolationSectionModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>(DemoFormSchema.symbol);

    private readonly violationCode: FieldDefinition<StringFieldModel> = this.schema.violationCodeField;
    private readonly violationDescription: FieldDefinition<StringFieldModel> = this.schema.violationDescriptionField;

    /**
     * Retrieves the violation code as a `StringFieldModel`.
     * 
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the violation code.
     */
    public getViolationCode(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationCode);
    }

    /**
     * Retrieves the violation description as a `StringFieldModel`.
     * 
     * @return {StringFieldModel} The `StringFieldModel` instance representing the violation description.
     */
    public getViolationDescription(): StringFieldModel {
        return this.get<StringFieldModel>(this.violationDescription);
    }
}