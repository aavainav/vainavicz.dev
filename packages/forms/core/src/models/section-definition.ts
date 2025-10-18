import { IDefinition, Definition } from "./definition";
import { IFieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageDefinition } from "./page-definition";
import { SectionModel } from "./section";

export interface ISectionDefinition extends IDefinition {
}

export class SectionDefinition<TSection extends SectionModel = SectionModel> extends Definition implements ISectionDefinition {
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

    public createNew(): SectionModel {
        return new SectionModel({ 
            id: crypto.randomUUID(), 
            pageId: "", 
            name: "", 
            revision: 1, 
            definition: this 
        }) as TSection;
    }
}