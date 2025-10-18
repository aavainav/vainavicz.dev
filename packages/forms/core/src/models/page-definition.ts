import { IDefinition, Definition } from "./definition";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { PageModel } from "./page";
import { ISectionDefinition } from "./section-definition";

export interface IPageDefinition extends IDefinition {
}

export class PageDefinition<TPage extends PageModel = PageModel> extends Definition implements IPageDefinition {
    constructor(name: string, formDefinition: FormDefinition<FormModel>) {
        super(
            crypto.randomUUID(),
            name,
            formDefinition
        );

        formDefinition?.registerPage(this);
    }

    public registerSection(sectionDefinition: ISectionDefinition): void {
        this.registerChild(sectionDefinition);
    }

    public createNew(): PageModel {
        return new PageModel({ 
            id: crypto.randomUUID(), 
            formId: "", 
            name: "", 
            revision: 1, 
            definition: this 
        }) as TPage;
    }
}