import { FieldModel, FieldDefinition, FormDefinition, PageDefinition, SectionDefinition } from "@forms/core";
import { DemoFormModel } from "./demo-form";
import { FirstPageModel } from "./first-page/first-page";
import { AgencySectionModel } from "./first-page/agency-section";

export interface IDemoFormDefinition {
    readonly firstPage: PageDefinition<FirstPageModel>;

    readonly agencySection: SectionDefinition<AgencySectionModel>;
    readonly agencyNameField: FieldDefinition<FieldModel>;
    readonly agencyOriField: FieldDefinition<FieldModel>;
}

export class DemoFormDefinition extends FormDefinition<DemoFormModel> implements IDemoFormDefinition {
    readonly firstPage: PageDefinition<FirstPageModel> = new PageDefinition<FirstPageModel>("first-page", this);

    readonly agencySection: SectionDefinition<AgencySectionModel> = new SectionDefinition<AgencySectionModel>("agency-section", this.firstPage);
    readonly agencyNameField: FieldDefinition<FieldModel> = new FieldDefinition<FieldModel>("agency-name", this.agencySection);
    readonly agencyOriField: FieldDefinition<FieldModel> = new FieldDefinition<FieldModel>("agency-origin", this.agencySection);
}  