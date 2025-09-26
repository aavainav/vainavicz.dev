import { IPage, PageModel } from "@forms/core";
import { HeaderSectionModel } from "./header-section";
import { ViolatorSectionModel } from "./violator-section";
import { VehicleSectionModel } from "./vehicle-section";
import { OwnerSectionModel } from "./owner-section";
import { CourtSectionModel } from "./court-section";
import { ViolationSectionModel } from "./violation-section";
import { ViolationLocationSectionModel } from "./violation-location-section";
import { ArrestingOfficerSectionModel } from "./arresting-officer-section";
import { FooterSectionModel } from "./footer-section";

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

    get ownerSection(): OwnerSectionModel {
        return this.sections.ownerSection as OwnerSectionModel;
    }

    get courtSection(): CourtSectionModel {
        return this.sections.courtSection as CourtSectionModel;
    }

    get violationSection(): ViolationSectionModel {
        return this.sections.violationSection as ViolationSectionModel;
    }

    get violationLocationSection(): ViolationLocationSectionModel {
        return this.sections.violationLocationSection as ViolationLocationSectionModel;
    }

    get arrestingOfficerSection(): ArrestingOfficerSectionModel {
        return this.sections.arrestingOfficerSection as ArrestingOfficerSectionModel;
    }

    get footerSection(): FooterSectionModel {
        return this.sections.footerSection as FooterSectionModel;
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
                    vehicleSection: VehicleSectionModel.create("Vehicle Section"),
                    ownerSection: OwnerSectionModel.create("Owner Section"),
                    courtSection: CourtSectionModel.create("Court Section"),
                    violationSection: ViolationSectionModel.create("Violation Section"),
                    violationLocationSection: ViolationLocationSectionModel.create("Violation Location Section"),
                    arrestingOfficerSection: ArrestingOfficerSectionModel.create("Arresting Officer Section"),
                    footerSection: FooterSectionModel.create("Footer Section")
                }
            }
        );
    }
}
