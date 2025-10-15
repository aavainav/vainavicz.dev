import { FieldDefinition, FormDefinition, PageDefinition, SectionDefinition } from "@forms/core";
import { DemoFormModel } from "./demo-form";
import { FirstPageModel } from "./first-page/first-page";
import { AgencySectionModel } from "./first-page/agency-section";

export interface IDemoFormDefinition {
    readonly formDefinition: FormDefinition<DemoFormModel>;
    
    readonly firstPage: PageDefinition<FirstPageModel>;

    readonly agencySection: SectionDefinition<AgencySectionModel>;
    readonly agencyNameField: FieldDefinition<any>;
    readonly agencyOriField: FieldDefinition<any>;
}

export class DemoFormDefinition implements IDemoFormDefinition {
    readonly formDefinition: FormDefinition<DemoFormModel> = new FormDefinition<DemoFormModel>("demo-form");

    readonly firstPage: PageDefinition<FirstPageModel> = new PageDefinition<FirstPageModel>("first-page", this.formDefinition);

    readonly agencySection: SectionDefinition<AgencySectionModel> = new SectionDefinition<AgencySectionModel>("agency-section", this.firstPage);
    readonly agencyNameField: FieldDefinition<any> = new FieldDefinition<any>("agency-name", this.agencySection);
    readonly agencyOriField: FieldDefinition<any> = new FieldDefinition<any>("agency-origin", this.agencySection);
}