import { IForm, FormModel, PageDefinition } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { DemoFormDefinition } from "./demo-form-definition";

export interface IDemoForm extends IForm {
}

export interface IDemoFormAttributes extends Omit<IDemoForm, "id" | "revision"> {
}

export interface IDemoFormModelAttributes extends IDemoForm {
}

export interface IDemoFormModel extends IDemoForm {
    readonly firstPageDefinition: PageDefinition<FirstPageModel>;
}

export class DemoFormModel extends FormModel implements IDemoFormModel {
    public readonly firstPageDefinition: PageDefinition<FirstPageModel>;

    constructor() {
        super();

        const definition = this.getDefinition() as DemoFormDefinition<DemoFormModel>; // Ensure definition is set

        if (!definition) {
            throw new Error("DemoFormDefinition is not set on the model.");
        }

        this.firstPageDefinition = definition.firstPage;
    }
}