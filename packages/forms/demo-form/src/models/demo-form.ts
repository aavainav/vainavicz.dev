import { IForm, FormModel, PageDefinition } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { DemoFormSchema } from "./demo-form-schema";

export interface IDemoForm extends IForm {
}

export interface IDemoFormModel extends IDemoForm {
    readonly firstPage: PageDefinition<FirstPageModel>;
    //readonly secondPage: PageDefinition<FirstPageModel>;
}

/**
 * Represents the model for the Demo Form, extending the base `FormModel` class
 * and implementing the `IDemoFormModel` interface. This model is responsible for
 * managing the data and behavior of the Demo Form.
 * @template DemoFormModel - The type of the demo form model.
 * @extends FormModel
 * @implements IDemoFormModel
 */
export class DemoFormModel extends FormModel implements IDemoFormModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>("demo-form-schema");
    public readonly firstPage: PageDefinition<FirstPageModel> = this.schema.firstPage;
    //public readonly secondPage: PageDefinition<FirstPageModel> = this.schema.secondPage;

    /**
     * Retrieves the collection of page definitions for the first page model.
     *
     * @returns {PageDefinition<FirstPageModel>} The page definition collection for the first page model.
     */
    public getFirstPageCollection(): PageDefinition<FirstPageModel> {
        return this.get<PageDefinition<FirstPageModel>>(this.firstPage);
    }

    /* public getSecondPageCollection(): PageDefinition<FirstPageModel> {
        return this.get<PageDefinition<FirstPageModel>>(this.secondPage);
    } */
}