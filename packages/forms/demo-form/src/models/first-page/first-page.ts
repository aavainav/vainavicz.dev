import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";
import { AgencySectionModel } from "./agency-section";

export interface IFirstPage {
    readonly agencySection: SectionDefinition<AgencySectionModel>;
}

export interface IFirstPageModel extends IFirstPage {
    readonly agencySection: SectionDefinition<AgencySectionModel>;
}

/**
 * Represents a page model for a demo form.
 * Extends the `PageModel` class and implements the `IFirstPageModel` interface.
 * 
 * This class provides a structure for defining and accessing sections
 * within a demo form page.
 */
export class FirstPageModel extends PageModel implements IFirstPageModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>("demo-form-schema");
    public readonly agencySection: SectionDefinition<AgencySectionModel> = this.schema.agencySection;

    /**
     * Retrieves the first section of the demo form page.
     *
     * @returns {AgencySectionModel} The first section of the demo form page.
     */
    public getAgencySection(): AgencySectionModel {
        return this.get<AgencySectionModel>(this.agencySection);
    }
}