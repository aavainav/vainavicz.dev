import { IDefinition, Definition } from "./definition";
import { Entity } from "./entity";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { PageModel, PageModelConstructor } from "./page";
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
export class PageDefinition<TPage extends PageModel = PageModel> extends Definition implements IPageDefinition {
    constructor(
        name: string, 
        formDefinition: FormDefinition<FormModel>,
        private readonly ctor: PageModelConstructor<TPage>) {
        super(
            name,
            formDefinition
        );

        formDefinition?.registerPage(this);
        PageModel.registerDefinition(PageModel, this);
    }

    /**
     * Registers a section definition as a child of the current page definition.
     *
     * @param sectionDefinition - The section definition to be registered. 
     * It should implement the `ISectionDefinition` interface.
     */
    public registerSection(sectionDefinition: ISectionDefinition): void {
        this.registerChild(sectionDefinition);
    }

    /**
     * Creates and returns a new instance of the `PageCollection` class.
     *
     * @returns {PageCollection} A new `PageCollection` instance.
     */
    public createNew(): PageCollection {
        return new PageCollection();
    }

    public createPage(parent: Entity<Definition>): TPage {
        return Entity.create(TPage, parent);
    }   
}