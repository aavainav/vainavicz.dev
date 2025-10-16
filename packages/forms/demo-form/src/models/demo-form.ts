import { IForm, FormModel, PageDefinition } from "@forms/core";
import { DemoFormDefinition } from "./demo-form-definition";
import { FirstPageModel } from "./first-page/first-page";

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

    constructor(formDefinition: DemoFormDefinition) {
        super();

        this.firstPageDefinition = formDefinition.firstPage;
    }
}