import { ISection, SectionModel } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export class HeaderSectionModel extends SectionModel {
    constructor(section: IHeaderSection) {
        super(section);
    }

    static initialize(parentId: string | null): IHeaderSection {
        let headerSection = SectionModel.initialize(parentId);
        return {
            ...headerSection,
            fields: {
            }
        };
    }
}
