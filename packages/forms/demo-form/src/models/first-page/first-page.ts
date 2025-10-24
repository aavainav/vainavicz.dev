import { IPage, PageModel, SectionDefinition } from "@forms/core";
import { AgencySectionModel } from "./agency-section";

export interface IFirstPage extends IPage {
}

export interface IFirstPageModel extends IFirstPage {
    readonly agencySection: SectionDefinition<AgencySectionModel>;
}   

/**
 * Represents the model for the first page of the form.
 * This class extends the `PageModel` and implements the `IFirstPageModel` interface.
 */
export class FirstPageModel extends PageModel implements IFirstPageModel {
    public readonly agencySection: SectionDefinition<AgencySectionModel>;
}