import { 
    FieldDefinition, 
    FormDefinition,
    NumberFieldModel,
    PageDefinition, 
    SectionDefinition,
    StringFieldModel
} from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { AgencySectionModel } from "./first-page/agency-section";
import { DemoFormModel } from "./demo-form";

export interface IDemoFormSchema {
    readonly name: string;

    readonly firstPage: PageDefinition<FirstPageModel>;

    readonly agencySection: SectionDefinition<AgencySectionModel>;
    readonly agencyNameField: FieldDefinition<StringFieldModel>;
    readonly agencyOriField: FieldDefinition<StringFieldModel>;
}

/**
 * Represents the schema definition for the demo form.
 * This class defines the structure of the form, including its pages, sections, and fields.
 * 
 * @implements {IDemoFormSchema} - The interface that this class implements.
 */
export class DemoFormSchema implements IDemoFormSchema {
    readonly name: string = "demo-form-schema";

    readonly formDefinition: FormDefinition<DemoFormModel> = new FormDefinition<DemoFormModel>("component-demo-form", DemoFormModel);

    readonly firstPage: PageDefinition<FirstPageModel> = new PageDefinition<FirstPageModel>("first-page", this.formDefinition, FirstPageModel);

    readonly agencySection: SectionDefinition<AgencySectionModel> = new SectionDefinition<AgencySectionModel>("agency-section", this.firstPage, AgencySectionModel);
    readonly agencyNameField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-name", this.agencySection, StringFieldModel);
    readonly agencyOriField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-ori", this.agencySection, StringFieldModel);
    readonly agencyCodeField: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("agency-code", this.agencySection, NumberFieldModel);
    readonly agencyAddressField: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-address", this.agencySection, StringFieldModel);
}