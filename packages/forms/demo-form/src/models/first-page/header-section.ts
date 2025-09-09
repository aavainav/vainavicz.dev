import { FieldDropdownModel, ISection, SectionModel } from "@forms/core";
import { FieldModel, FieldType } from "@forms/core";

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
                "agencyOri": FieldModel.initialize("Agency ORI", FieldType.String, headerSection.id),
                // TODO: Load options from API
                "agencyName": FieldDropdownModel.initializeDropdown("Agency Name", headerSection.id, undefined, [
                    { label: "Agency 1", value: "agency1" },
                    { label: "Agency 2", value: "agency2" },
                    { label: "Agency 3", value: "agency3" }
                ]),
                "agencyConfirmed": FieldModel.initialize("Agency Confirmed", FieldType.Boolean, headerSection.id),
                "numberOfUnits": FieldModel.initialize("Number of Units", FieldType.Number, headerSection.id)
            }
        });
    }
} 