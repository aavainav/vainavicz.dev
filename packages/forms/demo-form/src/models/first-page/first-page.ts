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

    get headerSection(): HeaderSectionModel {
        return this.sections.headerSection as HeaderSectionModel;
    }

    get personSection(): PersonSectionModel {
        return this.sections.personSection as PersonSectionModel;
    }

    get vehicleSection(): VehicleSectionModel {
        return this.sections.vehicleSection as VehicleSectionModel;
    }

    onPersonDrop = (event: DragEvent): void => {
        const data = event.dataTransfer?.getData("application/json");
        console.log("Person dropped:", data);

        const parsedData = data ? JSON.parse(data) : null;
        let firstName = "";
        let lastName = "";

        if (parsedData) {
            firstName = parsedData.data.firstName || "";
            lastName = parsedData.data.lastName || "";
        }

        if (firstName) {
            this.personSection.firstName.value = firstName;
        }

        if (lastName) {
            this.personSection.lastName.value = lastName;
        }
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