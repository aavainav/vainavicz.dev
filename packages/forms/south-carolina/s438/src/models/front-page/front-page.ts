import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { S438FormSchema } from "../s438-form-schema";
import { HeaderSectionModel } from "./header-section";
import { ViolatorSectionModel } from "./violator-section";
import { VehicleSectionModel } from "./vehicle-section";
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
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");
    private readonly headerSection: SectionDefinition<HeaderSectionModel> = this.schema.headerSection;
    private readonly violatorSection: SectionDefinition<ViolatorSectionModel> = this.schema.violatorSection;
    private readonly vehicleSection: SectionDefinition<VehicleSectionModel> = this.schema.vehicleSection;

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
        return this.get<ViolationSectionModel>(this.schema.violationSection);
    }
}