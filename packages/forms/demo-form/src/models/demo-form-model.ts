import { 
    ICitation,
    ICitationForm, 
    CitationForm, 
    FormModel, 
    PageDefinition, 
    PageCollection } from "@forms/core";
import { DemoFormSchema } from "./demo-form-schema";
import { FirstPageModel } from "./first-page/first-page";
import { SecondPageModel } from "./second-page/second-page";

export interface IDemoForm extends ICitationForm {
}

export interface IDemoFormModel extends IDemoForm {
    readonly firstPage: PageDefinition<FirstPageModel>;
    readonly secondPage: PageDefinition<SecondPageModel>;
}

/**
 * Represents the model for the Demo Form, extending the base `FormModel` class
 * and implementing the `IDemoFormModel` interface. This model is responsible for
 * managing the data and behavior of the Demo Form.
 * 
 * @extends CitationForm
 * @implements IDemoFormModel
 */
export class DemoFormModel extends CitationForm implements IDemoFormModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>(DemoFormSchema.symbol);
    public readonly firstPage: PageDefinition<FirstPageModel> = this.schema.firstPage;
    public readonly secondPage: PageDefinition<SecondPageModel> = this.schema.secondPage;

    /**
     * Retrieves the collection of page definitions for the first page model.
     * @returns {PageDefinition<FirstPageModel>} The page definition collection for the first page model.
     */
    public getFirstPageCollection(): PageCollection {
        return this.get<PageCollection>(this.firstPage);
    }

    /**
     * Retrieves the collection of page definitions for the second page model.
     * @returns {PageDefinition<SecondPageModel>} The page definition collection for the second page model.
     */
    public getSecondPageCollection(): PageCollection {
        return this.get<PageCollection>(this.secondPage);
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
     * 
     */
    public setDateOfViolation(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * Sets the time of violation in the citation form.
     * 
     */
    public setTimeOfViolation(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * Sets the issued date in the citation form.
     * 
     */
    public setIssuedDate(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * Sets the issued time in the citation form.
     * 
     */
    public setIssuedTime(): void {
        throw new Error("Method not implemented.");
    }

    /**
     * Sets the ticket number in the citation form.
     * 
     */
    public setTicketNumber(): void {
        throw new Error("Method not implemented.");
    }
}