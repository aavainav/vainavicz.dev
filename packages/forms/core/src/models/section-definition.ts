import { IDefinition, Definition } from "./definition";
import { IFieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageDefinition } from "./page-definition";
import { ISection, SectionModel } from "./section";

export interface ISectionDefinition extends IDefinition<ISection> {
}

export class SectionDefinition<TSection extends SectionModel> extends Definition<ISection> implements ISectionDefinition {
    constructor(pageDefinition: PageDefinition<PageModel>, sectionDefinition: ISectionDefinition) {
        super(
            sectionDefinition.id || crypto.randomUUID(),
            sectionDefinition.name,
            sectionDefinition.valueType,
            sectionDefinition.parent
        );

        pageDefinition.registerSection(this);
    }

    public registerField(fieldDefinition: IFieldDefinition): void {
        this.registerChild(fieldDefinition);
    }

    protected createNew(): TSection {
        return {} as TSection;
    }
}
