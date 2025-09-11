import { ISection, SectionModel } from "@forms/core";

export interface IPersonSection extends ISection {
}

export class PersonSectionModel extends SectionModel implements IPersonSection {
    constructor(section: IPersonSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.personSection";
    }
} 