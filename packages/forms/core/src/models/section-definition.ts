import { IDefinition, Definition } from "./definition";
import { IFieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageDefinition } from "./page-definition";
import { ISection, SectionModel } from "./section";

export interface ISectionDefinition extends IDefinition<ISection> {
}

export class SectionDefinition<TSection extends SectionModel = SectionModel> extends Definition<ISection> implements ISectionDefinition {
    constructor(name: string, pageDefinition: PageDefinition<PageModel>) {
        super(
            crypto.randomUUID(),
            name,
            pageDefinition
        );

        pageDefinition.registerSection(this);
    }

    public registerField(fieldDefinition: IFieldDefinition): void {
        this.registerChild(fieldDefinition);
    }
}