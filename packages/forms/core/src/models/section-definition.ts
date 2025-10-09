import { IDefinition, Definition } from "./definition";
import { SectionModel } from "./section";

export interface ISectionDefinition extends IDefinition {
}

export class SectionDefinition<TSection extends SectionModel> extends Definition implements ISectionDefinition {
    constructor(sectionDefinition: ISectionDefinition) {
        super(
            sectionDefinition.id || crypto.randomUUID(),
            sectionDefinition.name,
            sectionDefinition.valueType
        );
    }

    protected createSection(): TSection {
        return {} as TSection;
    }
}
