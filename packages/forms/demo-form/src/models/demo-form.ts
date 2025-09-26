import { FormModel, FormType, FormStatus, IForm } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { SecondPageModel } from "./second-page/second-page";

export interface IDemoForm extends IForm {
}

export class DemoFormModel extends FormModel implements IDemoForm {
    constructor(form: IDemoForm) {
        super(form);
    }

    get firstPage(): FirstPageModel {
        return this.pages["firstPage"] as FirstPageModel;
    }

    get secondPage(): SecondPageModel {
        return this.pages["secondPage"] as SecondPageModel;
    }

    static create(title: string): DemoFormModel {
        return FormModel.initialize<DemoFormModel>(DemoFormModel, { 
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