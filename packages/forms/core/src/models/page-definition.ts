import { IDefinition, Definition } from "./definition";
import { Entity } from "./entity";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { PageModel } from "./page";
import { PageCollection } from "./page-collection";
import { ISectionDefinition } from "./section-definition";

export interface IPageDefinition extends IDefinition {
}

export class PageDefinition<TPage extends PageModel = PageModel> extends Definition implements IPageDefinition {
    constructor(name: string, formDefinition: FormDefinition<FormModel>) {
        super(
            name,
            formDefinition
        );

        formDefinition?.registerPage(this);
    }

    public registerSection(sectionDefinition: ISectionDefinition): void {
        this.registerChild(sectionDefinition);
    }

    public createNew(): PageCollection {
        return new PageCollection();
    }

    public createPage(parent: Entity): TPage {
        return Entity.create<PageDefinition<TPage>, TPage>(PageModel, parent);
    }   
}