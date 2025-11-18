import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";
import { FrontPageOwnerDropzone } from "./dropzones/front-page-owner-dropzone";
import { FrontPageVehicleDropzone } from "./dropzones/front-page-vehicle-dropzone";
import { FrontPageViolatorDropzone } from "./dropzones/front-page-violator-dropzone";
import { ArrestingOfficerSectionModel } from "./arresting-officer-section";
import { CourtSectionModel } from "./court-section";
import { FooterSectionModel } from "./footer-section";
import { HeaderSectionModel } from "./header-section";
import { OwnerSectionModel } from "./owner-section";
import { VehicleSectionModel } from "./vehicle-section";
import { ViolatorSectionModel } from "./violator-section";
import { ViolationLocationSectionModel } from "./violation-location-section";
import { ViolationSectionModel } from "./violation-section";

export interface IFrontPage {
}

export interface IFrontPageModel extends IFrontPage {
}

/**
 * Represents a page model for a s438 form.
 * Extends the `PageModel` class and implements the `IFrontPageModel` interface.
 * 
 * This class provides a structure for defining and accessing sections
 * within a s438 form page.
 */
export class FrontPageModel extends PageModel implements IFrontPageModel {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema.symbol);
    private readonly headerSection: SectionDefinition<HeaderSectionModel> = this.schema.headerSection;
    private readonly violatorSection: SectionDefinition<ViolatorSectionModel> = this.schema.violatorSection;
    private readonly violationSection: SectionDefinition<ViolationSectionModel> = this.schema.violationSection;
    private readonly vehicleSection: SectionDefinition<VehicleSectionModel> = this.schema.vehicleSection;
    private readonly ownerSection: SectionDefinition<OwnerSectionModel> = this.schema.ownerSection;
    private readonly courtSection: SectionDefinition<CourtSectionModel> = this.schema.courtSection;
    private readonly violationLocationSection: SectionDefinition<ViolationLocationSectionModel> = this.schema.violationLocationSection;
    private readonly arrestingOfficerSection: SectionDefinition<ArrestingOfficerSectionModel> = this.schema.arrestingOfficerSection;
    private readonly footerSection: SectionDefinition<FooterSectionModel> = this.schema.footerSection;

    /**
     * Asynchronously initializes the component page model.
     *
     * @returns A promise that resolves when the initialization is complete.
     */
    public async initialize(): Promise<void> {
        this.registerDropzones();
        await super.initialize();
    }

    /**
     * Retrieves the header section of the s438 front page.
     * 
     * @returns {HeaderSectionModel} The header section of the s438 front page.
     */
    public getHeaderSection(): HeaderSectionModel {
        return this.get<HeaderSectionModel>(this.headerSection);
    }

    /**
     * Retrieves the violator section of the s438 front page.
     * 
     * @returns {ViolatorSectionModel} The violator section of the s438 front page.
     */
    public getViolatorSection(): ViolatorSectionModel {
        return this.get<ViolatorSectionModel>(this.violatorSection);
    }

    /**
     * Retrieves the vehicle section of the s438 front page.
     * 
     * @returns {VehicleSectionModel} The vehicle section of the s438 front page.
     */    
    public getVehicleSection(): VehicleSectionModel {
        return this.get<VehicleSectionModel>(this.vehicleSection);
    }

    /**
     * Retrieves the violation section of the s438 front page.
     * 
     * @returns {ViolationSectionModel} The violation section of the s438 front page.
     */
    public getViolationSection(): ViolationSectionModel {
        return this.get<ViolationSectionModel>(this.violationSection);
    }

    /**
     * Retrieves the owner section of the s438 front page.
     *
     * @return {OwnerSectionModel} The owner section of the s438 front page.
     */
    public getOwnerSection(): OwnerSectionModel {
        return this.get<OwnerSectionModel>(this.ownerSection);
    }

    /**
     * Retrieves the court section of the s438 front page.
     *
     * @return {CourtSectionModel} The court section of the s438 front page.
     */
    public getCourtSection(): CourtSectionModel {
        return this.get<CourtSectionModel>(this.courtSection);
    }

    /**
     * Retrieves the violation location section of the s438 front page.
     *
     * @return {ViolationLocationSectionModel} The violation location section of the s438 front page.
     */
    public getViolationLocationSection(): ViolationLocationSectionModel {
        return this.get<ViolationLocationSectionModel>(this.violationLocationSection);
    }

    /**
     * Retrieves the arresting officer section of the s438 front page.
     * 
     * @return {ArrestingOfficerSectionModel} The arresting officer section of the s438 front page.
     */
    public getArrestingOfficerSection(): ArrestingOfficerSectionModel {
        return this.get<ArrestingOfficerSectionModel>(this.arrestingOfficerSection);
    }

    /**
     * Retrieves the footer section of the s438 front page.
     *
     * @return {FooterSectionModel} The footer section of the s438 front page.
     */
    public getFooterSection(): FooterSectionModel {
        return this.get<FooterSectionModel>(this.footerSection);
    }

    private registerDropzones(): void {
        const violatorDropzone = new FrontPageViolatorDropzone(this, this.schema);
        const ownerDropzone = new FrontPageOwnerDropzone(this, this.schema);
        const vehicleDropzone = new FrontPageVehicleDropzone(this, this.schema);
        this.setDropzone(violatorDropzone.name, violatorDropzone);
        this.setDropzone(ownerDropzone.name, ownerDropzone);
        this.setDropzone(vehicleDropzone.name, vehicleDropzone);
    }
}