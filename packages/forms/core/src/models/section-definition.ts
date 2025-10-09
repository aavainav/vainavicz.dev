import { IDefinition, Definition } from "./definition";
import { ISection, SectionModel } from "./section";

export interface ISectionDefinition extends IDefinition<ISection> {
}

export class SectionDefinition<TSection extends SectionModel> extends Definition<ISection> implements ISectionDefinition {
    constructor(sectionDefinition: ISectionDefinition) {
        super(
            sectionDefinition.id || crypto.randomUUID(),
            sectionDefinition.name,
            sectionDefinition.valueType,
            sectionDefinition.parent
        );
    }

    protected createNew(): TSection {
        return {} as TSection;
    }
}
