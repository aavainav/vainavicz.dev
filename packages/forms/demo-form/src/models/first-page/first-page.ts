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

    static initialize(title: string): FirstPageModel {
        let firstPage = PageModel.initialize(title);
        return new FirstPageModel({
            ...firstPage,
            sections: {
                "headerSection": HeaderSectionModel.initialize("Header Section"),
                "personSection": PersonSectionModel.initialize("Person Section"),
                "vehicleSection": VehicleSectionModel.initialize("Vehicle Section")
            }
        });
    }
}
