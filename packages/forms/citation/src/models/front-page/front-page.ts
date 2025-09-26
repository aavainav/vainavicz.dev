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

    get headerSection(): HeaderSectionModel {
        return this.sections.headerSection as HeaderSectionModel;
    }

    get violatorSection(): ViolatorSectionModel {
        return this.sections.violatorSection as ViolatorSectionModel;
    }

    get vehicleSection(): VehicleSectionModel {
        return this.sections.vehicleSection as VehicleSectionModel;
    }

    static create(title: string, isDefault?: boolean): FrontPageModel {
        return PageModel.initialize<FrontPageModel>(
            FrontPageModel,
            {
                title: title,
                isDefault: isDefault,
                pageNumber: 1,
                sections: {
                    headerSection: HeaderSectionModel.create("Header Section"),
                    violatorSection: ViolatorSectionModel.create("Violator Section"),
                    vehicleSection: VehicleSectionModel.create("Vehicle Section")
                }
            }
        );
    }
}
