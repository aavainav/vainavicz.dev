import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";
import { FirstPagePersonDropzone } from "./dropzones/first-page-person-dropzone";
import { FirstPageVehicleDropzone } from "./dropzones/first-page-vehicle-dropzone";
import { AgencySectionModel } from "./agency-section";
import { PersonSectionModel } from "./person-section";
import { VehicleSectionModel } from "./vehicle-section";

export interface IFirstPage {
}

export interface IFirstPageModel extends IFirstPage {
}

/**
 * Represents a page model for a demo form.
 * Extends the `PageModel` class and implements the `IFirstPageModel` interface.
 * 
 * This class provides a structure for defining and accessing sections
 * within a demo form page.
 */
export class FirstPageModel extends PageModel implements IFirstPageModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>(DemoFormSchema.symbol);
    private readonly agencySection: SectionDefinition<AgencySectionModel> = this.schema.agencySection;
    private readonly personSection: SectionDefinition<PersonSectionModel> = this.schema.personSection;
    private readonly vehicleSection: SectionDefinition<VehicleSectionModel> = this.schema.vehicleSection;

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
     * Retrieves the first section of the demo form page.
     * @returns {AgencySectionModel} The first section of the demo form page.
     */
    public getAgencySection(): AgencySectionModel {
        return this.get<AgencySectionModel>(this.agencySection);
    }

    /**
     * Retrieves the person section of the demo form page.
     * @returns {PersonSectionModel} The person section of the demo form page.
     */
    public getPersonSection(): PersonSectionModel {
        return this.get<PersonSectionModel>(this.personSection);
    }

    /**
     * Retrieves the vehicle section of the demo form page.
     * @returns {VehicleSectionModel} The vehicle section of the demo form page.
     */    
    public getVehicleSection(): VehicleSectionModel {
        return this.get<VehicleSectionModel>(this.vehicleSection);
    }

    private registerDropzones(): void {
        const personDropzone = new FirstPagePersonDropzone(this, this.schema);
        const vehicleDropzone = new FirstPageVehicleDropzone(this, this.schema);
        this.setDropzone(personDropzone.name, personDropzone);
        this.setDropzone(vehicleDropzone.name, vehicleDropzone);
    }
}