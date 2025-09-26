import { FormModel, FormStatus, FormType, IForm } from "@forms/core";
import { FrontPageModel } from "./front-page/front-page";
import { NoticePageModel } from "./notice-page/notice-page";

export interface ICitationForm extends IForm {
}

export class CitationFormModel extends FormModel implements ICitationForm {
    constructor(form: ICitationForm) {
        super(form);
    }

    get frontPage(): FrontPageModel {
        return this.frontPage as FrontPageModel;
    }

    get noticePage(): NoticePageModel {
        return this.noticePage as NoticePageModel;
    }

    static create(title: string): CitationFormModel {
        return FormModel.initialize<CitationFormModel>(
            CitationFormModel,    
            {
                title: title,
                status: FormStatus.Draft,
                type: FormType.Citation,
                version: 1,
                pages: {
                    frontPage: FrontPageModel.create("Front Page", true),
                    noticePage: NoticePageModel.create("Notice Page", true)
                }
            }
        );
    }
}