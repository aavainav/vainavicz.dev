import { ICitation, IForm, CitationForm, FormModel, PageDefinition, PageCollection } from "@forms/core";
import { S438FormSchema } from "./s438-form-schema";
import { FrontPageModel } from "./front-page/front-page";
import { NoticePageModel } from "./notice-page/notice-page";

export interface IS438Form extends IForm {
}

export interface IS438FormModel extends IS438Form {
    readonly frontPage: PageDefinition<FrontPageModel>;
    readonly noticePage: PageDefinition<NoticePageModel>;
}

/**
 * Represents the S438 form model, which extends the base `FormModel` and implements the `IS438Form` interface.
 * This class provides access to the schema, page definitions, and methods to retrieve collections of page definitions
 * for the front page and notice page models.
 *
 * @extends FormModel
 * @implements IS438Form
 */
export class S438FormModel extends CitationForm implements IS438Form {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);
    public readonly frontPage: PageDefinition<FrontPageModel> = this.schema.frontPage;
    public readonly noticePage: PageDefinition<NoticePageModel> = this.schema.noticePage;

    /**
     * Retrieves the collection of page definitions for the front page model.
     * 
     * @returns {PageDefinition<FrontPageModel>} The page definition collection for the front page model.
     */
    public async getFrontPageCollection(): Promise<PageCollection> {
        return this.get<PageCollection>(this.frontPage);
    }

    /**
     * Retrieves the collection of page definitions for the notice page model.
     * 
     * @returns {PageDefinition<NoticePageModel>} The page definition collection for the notice page model.
     */
    public async getNoticePageCollection(): Promise<PageCollection> {
        return this.get<PageCollection>(this.noticePage);
    }

    /**
     * Retrieves the citation data associated with the form.
     * 
     * @returns {ICitation} The citation data object.
     */
    public getCitationData(): ICitation {
        throw new Error("Method not implemented.");
    }

    /**
     * Sets the date of violation in the citation form.
     */
    public setDateOfViolation(): void {
        // TODO: Move date formatting to a utility function
        const date = new Date();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const year = date.getFullYear();
        const formattedDate = `${month}/${day}/${year}`;
        const violationDateField = this.getFirstField(this.schema.violationDateOfViolationField);

        violationDateField.setIsEnabled(false);
        violationDateField.setValue(formattedDate);
    }

    /**
     * Sets the time of violation in the citation form.
     */
    public setTimeOfViolation(): void {
        this.getFirstField(this.schema.violationTimeOfViolationField).setValue(new Date().toLocaleTimeString());
    }

    /**
     * Sets the issued date in the citation form.
     */
    public setIssuedDate(): void {
    }

    /**
     * Sets the issued time in the citation form.
     */
    public setIssuedTime(): void {
    }

    /**
     * Sets the ticket number in the citation form.
     */
    public setTicketNumber(): void {
        const ticketNumberField = this.getFirstField(this.schema.footerTicketNumberField);

        ticketNumberField.setIsEnabled(false);
        ticketNumberField.setValue("20250000000000");
    }
}