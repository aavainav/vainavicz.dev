import { FormModel, IForm } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { SecondPageModel } from "./second-page/second-page";

export interface IDemoForm extends IForm {
}

export class DemoFormModel extends FormModel implements IDemoForm {
    constructor(form: IDemoForm) {
        super(form);
    }

    static create(title: string): DemoFormModel {
        const demoForm = FormModel.initialize<DemoFormModel>("demoForm", title);

        demoForm.pages.push(FirstPageModel.create("firstPage", "First Page", true));
        demoForm.pages.push(SecondPageModel.create("secondPage", "Second Page", true));

        return demoForm;
    }
}