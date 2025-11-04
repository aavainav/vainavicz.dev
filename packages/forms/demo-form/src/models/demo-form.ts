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
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>("demo-form-schema");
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

    getCitationData(): ICitation {
        throw new Error("Method not implemented.");
    }

    setDateOfViolation(): void {
        throw new Error("Method not implemented.");
    }
    setTimeOfViolation(): void {
        throw new Error("Method not implemented.");
    }
    setIssuedDate(): void {
        throw new Error("Method not implemented.");
    }
    setIssuedTime(): void {
        throw new Error("Method not implemented.");
    }
    setTicketNumber(): void {
        throw new Error("Method not implemented.");
    }
}