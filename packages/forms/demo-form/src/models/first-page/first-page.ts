import { IPage, PageModel } from "@forms/core";
import { HeaderSectionModel } from "./header-section";
import { PersonSectionModel } from "./person-section";
import { VehicleSectionModel } from "./vehicle-section";

export interface IFirstPage extends IPage {
}

export class FirstPageModel extends PageModel {
    constructor(page: IFirstPage) {
        super(page);
    }

    static initialize(title: string, parentId: string | null): FirstPageModel {
        let firstPage = PageModel.initialize(title, parentId);
        return new FirstPageModel({
            ...firstPage,
            sections: {
                "headerSection": HeaderSectionModel.initialize("Header Section", firstPage.id),
                "personSection": PersonSectionModel.initialize("Person Section", firstPage.id),
                "vehicleSection": VehicleSectionModel.initialize("Vehicle Section", firstPage.id)
            }
        });
    }
}
