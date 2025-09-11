import { ISection, SectionModel } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export class HeaderSectionModel extends SectionModel {
    constructor(section: IHeaderSection) {
        super(section);
    }

    static initialize(title: string): HeaderSectionModel {
        let headerSection = SectionModel.initialize(title);
        return new HeaderSectionModel({
            ...headerSection,
            fields: {
            }
        });
    }
}
