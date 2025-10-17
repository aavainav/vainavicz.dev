import { IDefinition, Definition } from "./definition";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { IPage, PageModel } from "./page";
import { ISectionDefinition } from "./section-definition";

export interface IPageDefinition extends IDefinition<IPage> {
}

export class PageDefinition<TPage extends PageModel = PageModel> extends Definition<IPage> implements IPageDefinition {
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
}