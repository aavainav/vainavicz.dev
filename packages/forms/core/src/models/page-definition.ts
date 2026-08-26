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

/** Represents the definition of a page within a form. */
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

        this.ensureCtorExists();
        PageModel.registerDefinition(this.ctor, this);
    }

    public registerSection(sectionDefinition: ISectionDefinition): void {
        this.registerChild(sectionDefinition);
    }

    public createNew(): PageCollection {
        return new PageCollection();
    }

    public createPage(parent: Entity<Definition>): TPage {
        this.ensureCtorExists();
        const page = <TPage>Entity.create(this.ctor, parent);

        return page.setName(this.name);
    }

    private ensureCtorExists(): void {
        if (!this.ctor) {
            throw new Error(`PageDefinition.ensureCtorExists: No constructor defined for page '${this.name}'.`);
        }
    }
}
