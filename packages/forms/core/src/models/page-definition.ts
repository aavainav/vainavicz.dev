import { IDefinition, Definition } from "./definition";
import { Entity } from "./entity";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { PageModel } from "./page";
import { PageCollection } from "./page-collection";
import { ISectionDefinition } from "./section-definition";

export interface IPageDefinition extends IDefinition {
}

/**
 * Represents the definition of a page within a form. This class is responsible for
 * managing the lifecycle of a page, including its creation and registration of sections.
 * 
 * @template TPage - The type of the page model that extends `PageModel`.
 * 
 * @extends Definition
 * @implements IPageDefinition
 */
export class PageDefinition<TPage extends PageModel> extends Definition implements IPageDefinition {
    constructor(name: string, formDefinition: FormDefinition<FormModel>) {
        super(
            name,
            formDefinition
        );

        formDefinition?.registerPage(this);
        PageModel.registerDefinition(PageModel, this);
    }

    public registerSection(sectionDefinition: ISectionDefinition): void {
        this.registerChild(sectionDefinition);
    }

    public createNew(): PageCollection {
        return new PageCollection();
    }

    public createPage(parent: Entity<Definition>): TPage {
        return Entity.create<PageDefinition<TPage>, TPage>(PageModel, parent);
    }   
}