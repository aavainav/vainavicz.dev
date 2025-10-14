import { IDefinition, Definition } from "./definition";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { IPage, PageModel } from "./page";
import { ISectionDefinition } from "./section-definition";

export interface IPageDefinition extends IDefinition<IPage> {
}

export class PageDefinition<TPage extends PageModel> extends Definition<IPage> implements IPageDefinition {
    constructor(formDefinition: FormDefinition<FormModel>, pageDefinition: IPageDefinition) {
        super(
            pageDefinition.id || crypto.randomUUID(),
            pageDefinition.name,
            pageDefinition.valueType,
            pageDefinition.parent
        );

        formDefinition.registerPage(this);
    }

    public registerSection(sectionDefinition: ISectionDefinition): void {
        this.registerChild(sectionDefinition);
    }

    protected createNew(): TPage {
        return {} as TPage;
    }
}