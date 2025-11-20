import { IDefinition, Definition } from "./definition";
import { Entity } from "./entity";
import { FormDefinition } from "./form-definition";
import { FormModel } from "./form";
import { PageModel, PageModelConstructor } from "./page";
import { PageCollection } from "./page-collection";
import { ISectionDefinition } from "./section-definition";

export interface IPageDefinition extends IDefinition {
    registerSection(sectionDefinition: ISectionDefinition): void;
    createNew(): PageCollection;
    createPage(parent: Entity<Definition>): PageModel;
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
    /**
     * Constructs a new instance of the page definition.
     *
     * @param name - The name of the page.
     * @param formDefinition - The form definition to which this page belongs.
     * @param ctor - The constructor for the page model associated with this page definition.
     */
    constructor(
        name: string, 
        formDefinition: FormDefinition<FormModel>,
        private readonly ctor: PageModelConstructor<TPage>) {
        super(
            name,
            formDefinition
        );

        formDefinition?.registerPage(this);
        
        this.ensureCtorExists();
        PageModel.registerDefinition(this.ctor, this);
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

    /**
     * Creates a new page instance using the specified parent entity.
     *
     * @param parent - The parent entity of the page being created.
     * @returns A new instance of the page (`TPage`) associated with this definition.
     * @throws {Error} If no constructor (`ctor`) is defined for the page.
     */
    public createPage(parent: Entity<Definition>): TPage {
        this.ensureCtorExists();
        const page = <TPage>Entity.create(this.ctor, parent);
        
        page.setName(this.name);

        return page;
    }

    private ensureCtorExists(): void {
        if (!this.ctor) {
            throw new Error(`PageDefinition.ensureCtorExists: No constructor defined for page '${this.name}'.`);
        }
    }
}