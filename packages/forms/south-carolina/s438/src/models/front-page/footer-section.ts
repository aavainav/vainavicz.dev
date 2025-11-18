import { 
    ISection,
    FieldDefinition,
    FormModel,
    SectionModel, 
    StringFieldModel } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";

export interface IFooterSection extends ISection {
}

export interface IFooterSectionModel extends IFooterSection {
}

/**
 * Represents the model for the footer section of the front page in the s438 form.
 * This class extends the `SectionModel` and implements the `IFooterSectionModel` interface.
 * It provides field definitions for various footer-related data.
 *
 * @extends SectionModel
 * @implements IFooterSectionModel
 */
export class FooterSectionModel extends SectionModel implements IFooterSectionModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);

    private readonly ticketNumber: FieldDefinition<StringFieldModel> = this.schema.footerTicketNumberField;

    /**
     * Retrieves the ticket number field model.
     *
     * @returns {StringFieldModel} The model representing the ticket number field.
     */
    public getTicketNumber(): StringFieldModel {
        return this.get<StringFieldModel>(this.ticketNumber);
    }
} 