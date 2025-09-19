import { FormModel, IForm } from "@forms/core";
import { FrontPageModel } from "../models/front-page/front-page";

export interface ITestDemoForm extends IForm {
}

export default class TestDemoFormModel extends FormModel {
    constructor(form: ITestDemoForm) {
        super(form);
    }

    static create(title: string): TestDemoFormModel {
        const demoForm = FormModel.initialize<TestDemoFormModel>("demoForm", title);

        demoForm.pages.push(FrontPageModel.create("frontPage", "Front Page"));

        return demoForm;
    }
}