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

    static create(name: string, title: string): FirstPageModel {
        return PageModel.initialize<FirstPageModel>(
            FirstPageModel,
            { 
                id: crypto.randomUUID(), 
                name, 
                title,
                pageNumber: 1,
                sections: [
                    HeaderSectionModel.create("headerSection", "Header Section"),
                    PersonSectionModel.create("personSection", "Person Section"),
                    VehicleSectionModel.create("vehicleSection", "Vehicle Section")
                ]
            }
        );
    }
}
