import { FormModel, IForm } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
//import { SecondPageModel } from "./second-page/second-page";

export interface IDemoForm extends IForm {
}

export class DemoFormModel extends FormModel {
    constructor(form: IDemoForm) {
        super(form);
    }

    static initialize(title:string): DemoFormModel {
        let form = FormModel.initialize(title);
        return new DemoFormModel({
            ...form,
            pages: {
                "firstPage": FirstPageModel.initialize("First Page", form.id),
                //"secondPage": SecondPageModel.initialize()
            }
        });
    } 
}
