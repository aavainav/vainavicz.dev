import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";
import { AgencySectionModel } from "./agency-section";
import { ViolationSectionModel } from "./violation-section";

export interface ISecondPage {
}

export interface ISecondPageModel extends ISecondPage {
}

/**
 * Represents a page model for a demo form.
 * Extends the `PageModel` class and implements the `ISecondPageModel` interface.
 * 
 * This class provides a structure for defining and accessing sections
 * within a demo form page.
 */
export class SecondPageModel extends PageModel implements ISecondPageModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>(DemoFormSchema.symbol);
    private readonly agencySection: SectionDefinition<AgencySectionModel> = this.schema.secondPageAgencySection;
    private readonly violationSection: SectionDefinition<ViolationSectionModel> = this.schema.violationSection;

    /**
     * Retrieves the first section of the demo form page.
     * 
     * @returns {AgencySectionModel} The first section of the demo form page.
     */
    public getAgencySection(): AgencySectionModel {
        return this.get<AgencySectionModel>(this.agencySection);
    }

    /**
     * Retrieves the violation section of the demo form page.
     * 
     * @returns {ViolationSectionModel} The violation section of the demo form page.
     */
    public getViolationSection(): ViolationSectionModel {
        return this.get<ViolationSectionModel>(this.violationSection);
    }
}