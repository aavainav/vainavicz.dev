import { ISection, SectionModel } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export class HeaderSectionModel extends SectionModel implements IHeaderSection {
    constructor(section: IHeaderSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.headerSection";
    }
} 