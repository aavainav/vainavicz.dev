import { ISection, SectionModel } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export class HeaderSectionModel extends SectionModel {
    constructor(section: IHeaderSection) {
        super(section);
    }

    static initialize(title: string, parentId: string | null): HeaderSectionModel {
        let headerSection = SectionModel.initialize(title, parentId);
        return new HeaderSectionModel({
            ...headerSection,
            fields: {
            }
        });
    }
}
