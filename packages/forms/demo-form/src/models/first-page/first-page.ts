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

    get path(): string {
        return "demoForm.pages.firstPage";
    }

    static create(title: string, isDefault: boolean): FirstPageModel {
        return PageModel.initialize<FirstPageModel>(
            FirstPageModel,
            {
                title,
                isDefault,
                pageNumber: 1,
                sections: {
                    headerSection: HeaderSectionModel.create("Header Section"),
                    personSection: PersonSectionModel.create("Person Section"),
                    vehicleSection: VehicleSectionModel.create("Vehicle Section")
                }
            }
        );
    }
}
