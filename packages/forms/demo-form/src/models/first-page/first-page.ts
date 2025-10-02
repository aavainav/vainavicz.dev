import { IPage, PageModel, PersonDropzone } from "@forms/core";
import { HeaderSectionModel } from "./header-section";
import { PersonSectionModel } from "./person-section";
import { VehicleSectionModel } from "./vehicle-section";

export interface IFirstPage extends IPage {
}

export class FirstPageModel extends PageModel {
    constructor(page: IFirstPage) {
        super(page);

        this.registerDropzones();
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

    registerDropzones(): void {
        // TODO: extend PersonDropzone to create ViolatorDropzone with specific fields.
        this.registerDropzone(new PersonDropzone(this.personSection.firstName, this.personSection.lastName));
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