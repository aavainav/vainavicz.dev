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

/**
 * Represents the definition of a section within a form. This class extends the `Definition` class
 * and implements the `ISectionDefinition` interface, providing functionality to manage fields
 * and create new section instances.
 *
 * @template TSection - The type of the section model, which extends `SectionModel`.
 */
export class SectionDefinition<TSection extends SectionModel = SectionModel> extends Definition implements ISectionDefinition {
    /**
     * Constructs a new instance of the section definition.
     *
     * @param name - The name of the section.
     * @param pageDefinition - The page definition to which this section belongs.
     * @param ctor - The constructor function for the section model.
     */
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

    /**
     * Retrieves the PageDefinition associated with this section.
     * 
     * @returns The PageDefinition associated with this section.
     */
    public getPageDefinition(): PageDefinition<PageModel> {
        return this.parent as PageDefinition<PageModel>;
    }

    /**
     * Registers a field definition as a child of the current section definition.
     *
     * @param fieldDefinition - The field definition to be registered.
     */
    public registerField(fieldDefinition: IFieldDefinition): void {
        this.registerChild(fieldDefinition);
    }

    /**
     * Creates a new section entity using the provided parent entity.
     *
     * @param parent - The parent entity of type `Entity<Definition>` to associate with the new section.
     * @returns A new section entity of type `TSection`.
     * @throws Will throw an error if the constructor (`ctor`) does not exist.
     */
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