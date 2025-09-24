import { IPage, PageModel } from "@forms/core";
import { HeaderSectionModel } from "./header-section";
import { ViolatorSectionModel } from "./violator-section";
import { VehicleSectionModel } from "./vehicle-section";

export interface IFrontPage extends IPage {
}

export class FrontPageModel extends PageModel {
    constructor(page: IFrontPage) {
        super(page);
    }

    get path(): string {
        return "citationForm.pages.frontPage";
    }

    static create(name: string, title: string, isDefault?: boolean): FrontPageModel {
        return PageModel.initialize<FrontPageModel>(
            FrontPageModel,
            {
                name: name, 
                title: title,
                isDefault: isDefault,
                pageNumber: 1,
                sections: [
                    HeaderSectionModel.create("headerSection", "Header Section"),
                    ViolatorSectionModel.create("violatorSection", "Violator Section"),
                    VehicleSectionModel.create("vehicleSection", "Vehicle Section")
                ]
            }
        );
    }
}
