import { ISection, FieldDefinition, FormModel, NumberFieldModel, SectionModel, StringFieldModel } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";

export interface IAgencySection extends ISection {
}

export interface IAgencySectionModel extends IAgencySection {
}

/**
 * Represents the model for the agency section of the second page in the demo form.
 * This class extends the `SectionModel` and implements the `IAgencySectionModel` interface.
 * It provides field definitions for various agency-related data.
 *
 * @extends SectionModel
 * @implements IAgencySectionModel
 */
export class AgencySectionModel extends SectionModel implements IAgencySectionModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>(DemoFormSchema.symbol);

    private readonly agencyName: FieldDefinition<StringFieldModel> = this.schema.secondPageAgencyNameField;
    private readonly agencyOri: FieldDefinition<StringFieldModel> = this.schema.secondPageAgencyOriField;
    private readonly agencyCode: FieldDefinition<NumberFieldModel> = this.schema.secondPageAgencyCodeField;
    private readonly agencyAddress: FieldDefinition<StringFieldModel> = this.schema.secondPageAgencyAddressField;

    /**
     * Retrieves the agency name as a `StringFieldModel`.
     *
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the agency name.
     */
    public getAgencyName(): StringFieldModel {
        return this.get<StringFieldModel>(this.agencyName);
    }

    /**
     * Retrieves the agency ORI (Originating Agency Identifier) as a `StringFieldModel`.
     *
     * @returns {StringFieldModel} The `StringFieldModel` instance representing the agency ORI.
     */
    public getAgencyOri(): StringFieldModel {
        return this.get<StringFieldModel>(this.agencyOri);
    }

    /**
     * Retrieves the agency code as a `NumberFieldModel` instance.
     *
     * @returns {NumberFieldModel} The `NumberFieldModel` representing the agency code.
     */
    public getAgencyCode(): NumberFieldModel {
        return this.get<NumberFieldModel>(this.agencyCode);
    }

    /**
     * Retrieves the agency address as a `StringFieldModel`.
     *
     * @returns {StringFieldModel} The agency address field model.
     */
    public getAgencyAddress(): StringFieldModel {
        return this.get<StringFieldModel>(this.agencyAddress);
    }
}