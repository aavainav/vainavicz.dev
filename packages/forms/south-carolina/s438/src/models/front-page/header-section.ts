import { ISection, SectionModel } from "@forms/core";

export interface IHeaderSection extends ISection {
}

export interface IHeaderSectionModel extends IHeaderSection {
}

/**
 * Represents the model for the agency section of the first page in the demo form.
 * This class extends the `SectionModel` and implements the `IAgencySectionModel` interface.
 * It provides field definitions for various agency-related data.
 *
 * @extends SectionModel
 * @implements IHeaderSectionModel
 */
export class HeaderSectionModel extends SectionModel implements IHeaderSectionModel {
}