import { IFormCatalogItem } from "@forms/catalog";

/** Defines a form configuration assigned to the agency the user is logged into, paired with the catalog form that renders it. */
export interface IDataEntryForm {
    /** The catalog form to render for data entry, or undefined when no catalog form matches the assigned configuration. */
    readonly catalogItem?: IFormCatalogItem;
    /** The id of the ethos form configuration the form was resolved from. */
    readonly formConfigurationId: number;
    /** The title of the form configuration. */
    readonly title: string;
    /** The version of the form configuration, as `major.minor`. */
    readonly version: string;
}
