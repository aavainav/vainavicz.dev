import { IForm, FormModel, PageDefinition, PageCollection, RuleCollection } from "@forms/core";
import { DemoFormSchema } from "./demo-form-schema";
import { DemoFormRuleCollection } from "./demo-form-rule-collection";
import { FirstPageModel } from "./first-page/first-page";
import { SecondPageModel } from "./second-page/second-page";

export interface IDemoForm extends IForm {
}

export interface IDemoFormModel extends IDemoForm {
    readonly firstPage: PageDefinition<FirstPageModel>;
    readonly secondPage: PageDefinition<SecondPageModel>;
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
     * Retrieves the collection of rules associated with the demo form.
     *
     * @returns {RuleCollection} An instance of `DemoFormRuleCollection` containing the rules for the demo form.
     */
    public getRuleCollection(): RuleCollection {
        return new DemoFormRuleCollection();
    }
}