import { FormModel, FormStatus, FormType, IForm } from "@forms/core";
import { FirstPageModel } from "../models/first-page/first-page";
import { SecondPageModel } from "../models/second-page/second-page";

export interface ITestDemoForm extends IForm {
}

export default class TestDemoFormModel extends FormModel {
    constructor(form: ITestDemoForm) {
        super(form);
    }

    static create(title: string): TestDemoFormModel {
        return new TestDemoFormModel({
            id: "demoForm",
            title,
            status: FormStatus.Draft,
            type: FormType.Crash,
            version: 1,
            pages: {
                firstPage: FirstPageModel.create("First Page", true),
                secondPage: SecondPageModel.create("Second Page", false)
            }
        });
    }
}