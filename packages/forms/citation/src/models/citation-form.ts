import { FormModel, IForm } from "@forms/core";
import { FrontPageModel } from "./front-page/front-page";

export interface ICitationForm extends IForm {
}

export class CitationFormModel extends FormModel implements ICitationForm {
    constructor(form: ICitationForm) {
        super(form);
    }

    static create(title: string): CitationFormModel {
        const citationForm = FormModel.initialize<CitationFormModel>("citationForm", title);

        citationForm.pages.push(FrontPageModel.create("frontPage", "Front Page", true));

        return citationForm;
    }
}