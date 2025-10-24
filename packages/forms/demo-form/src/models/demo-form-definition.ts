import { 
    FieldDefinition, 
    FormDefinition, 
    FormModel, 
    PageDefinition, 
    SectionDefinition,
    StringFieldModel
} from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { AgencySectionModel } from "./first-page/agency-section";

export interface IDemoFormDefinition {
    readonly firstPage: PageDefinition<FirstPageModel>;

    readonly agencySection: SectionDefinition<AgencySectionModel>;
    readonly agencyNameField: FieldDefinition<StringFieldModel>;
    readonly agencyOriField: FieldDefinition<StringFieldModel>;
}

/**
 * Represents the definition of a demo form, extending the base `FormDefinition` class
 * and implementing the `IDemoFormDefinition` interface. This class defines the structure
 * of the form, including its pages, sections, and fields.
 *
 * @template TFormModel - The type of the form model that this definition is associated with.
 *
 * @extends FormDefinition<TFormModel>
 * @implements IDemoFormDefinition
 */
export class DemoFormDefinition<TFormModel extends FormModel> extends FormDefinition<TFormModel> implements IDemoFormDefinition {
    readonly firstPage: PageDefinition<FirstPageModel> = new PageDefinition<FirstPageModel>("first-page", this, FirstPageModel);

    readonly agencySection: SectionDefinition<AgencySectionModel> = new SectionDefinition<AgencySectionModel>("agency-section", this.firstPage, AgencySectionModel);
    readonly agencyNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-name", this.agencySection, StringFieldModel);
    readonly agencyOriField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-origin", this.agencySection, StringFieldModel);
}