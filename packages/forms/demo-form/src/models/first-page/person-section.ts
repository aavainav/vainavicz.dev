import { ISection, SectionModel } from "@forms/core";

export interface IPersonSection extends ISection {
}

export class PersonSectionModel extends SectionModel {
    constructor(section: IPersonSection) {
        super(section);
    }

    static initialize(parentId: string | null): IPersonSection {
        let personSection = SectionModel.initialize(parentId);
        return {
            ...personSection,
            fields: {
            }
        };
    }
} 