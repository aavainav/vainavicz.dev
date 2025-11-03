import { FormModel, FormStatus, FormType, IForm } from "@forms/core";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";

export interface ITestCitationForm extends IForm {
}

export default class TestCitationFormModel extends FormModel {
    constructor(form: ITestCitationForm) {
        super(form);
    }

    get frontPage(): FrontPageModel {
        return this.pages.frontPage as FrontPageModel;
    }

    get noticePage(): NoticePageModel {
        return this.pages.noticePage as NoticePageModel;
    }

    static create(title: string): TestCitationFormModel {
        return FormModel.initialize<TestCitationFormModel>(
            TestCitationFormModel, 
            {
                title: title,
                type: FormType.Citation,
                status: FormStatus.Draft,
                version: 1,
                pages: {
                    frontPage: FrontPageModel.create("Front Page"),
                    noticePage: NoticePageModel.create("Notice Page")
                }
            }
        );
    }
}