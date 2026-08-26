import { IDefinition, Definition } from "./definition";
import { Entity } from "./entity";
import { IFieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageDefinition } from "./page-definition";
import { SectionModel, SectionModelConstructor } from "./section";

export interface ISectionDefinition extends IDefinition {
    getPageDefinition(): PageDefinition<PageModel>;
    registerField(fieldDefinition: IFieldDefinition): void;
    createNew(parent: Entity<Definition>): SectionModel;
}

/** Represents the definition of a section within a form. */
export class SectionDefinition<TSection extends SectionModel = SectionModel> extends Definition implements ISectionDefinition {
    constructor(
        name: string,
        pageDefinition: PageDefinition<PageModel>,
        private readonly ctor: SectionModelConstructor<TSection>
    ) {
        super(
            name,
            pageDefinition
        );

        pageDefinition.registerSection(this);

        this.ensureCtorExists();
        SectionModel.registerDefinition(this.ctor, this);
    }

    public getPageDefinition(): PageDefinition<PageModel> {
        return this.parent as PageDefinition<PageModel>;
    }

    public registerField(fieldDefinition: IFieldDefinition): void {
        this.registerChild(fieldDefinition);
    }

    public createNew(parent: Entity<Definition>): TSection {
        this.ensureCtorExists();
        return Entity.create(this.ctor, parent);
    }

    private ensureCtorExists(): void {
        if (!this.ctor) {
            throw new Error(`SectionDefinition.ensureCtorExists: No constructor defined for section '${this.name}'.`);
        }
    }
}
