import { IPage, PageModel, SectionDefinition } from "@forms/core";
import { AgencySectionModel } from "./agency-section";

export interface IFirstPage extends IPage {
}

export interface IFirstPageAttributes extends Omit<IFirstPage, "id" | "revision"> {
}

export interface IFirstPageModelAttributes extends IFirstPage {
}

export interface IFirstPageModel extends IFirstPage {
    readonly agencySection: SectionDefinition<AgencySectionModel>;
}   

export class FirstPageModel extends PageModel implements IFirstPageModel {
    public readonly agencySection: SectionDefinition<AgencySectionModel>;
}