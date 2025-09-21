import { FormModel, IForm } from "@forms/core";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

export interface ITestDemoForm extends IForm {
}

export default class TestDemoFormModel extends FormModel {
    constructor(form: ITestDemoForm) {
        super(form);
    }

    static create(title: string): TestDemoFormModel {
        const demoForm = FormModel.initialize<TestDemoFormModel>("demoForm", title);

        demoForm.pages.push(FirstPageModel.create("firstPage", "First Page", true));
        demoForm.pages.push(SecondPageModel.create("secondPage", "Second Page", true));

        return demoForm;
    }
}