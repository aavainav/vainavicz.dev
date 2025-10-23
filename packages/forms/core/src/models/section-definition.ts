import { IDefinition, Definition } from "./definition";
import { IFieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageDefinition } from "./page-definition";
import { SectionModel } from "./section";

export interface ISectionDefinition extends IDefinition {
}

/**
 * Represents the definition of a section within a form. This class extends the `Definition` class
 * and implements the `ISectionDefinition` interface, providing functionality to manage fields
 * and create new section instances.
 *
 * @template TSection - The type of the section model, which extends `SectionModel`.
 */
export class SectionDefinition<TSection extends SectionModel = SectionModel> extends Definition implements ISectionDefinition {
    constructor(name: string, pageDefinition: PageDefinition<PageModel>) {
        super(
            name,
            pageDefinition
        );

        pageDefinition.registerSection(this);
        SectionModel.registerDefinition(SectionModel, this);
    }

    public registerField(fieldDefinition: IFieldDefinition): void {
        this.registerChild(fieldDefinition);
    }

    public createNew(): SectionModel {
        return new SectionModel() as TSection;
    }
}