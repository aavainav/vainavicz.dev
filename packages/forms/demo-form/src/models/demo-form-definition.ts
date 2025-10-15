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
    readonly formDefinition: FormDefinition<DemoFormModel> = new FormDefinition<DemoFormModel>();
    readonly firstPage: PageDefinition<FirstPageModel> = new PageDefinition<FirstPageModel>();
    readonly agencySection: SectionDefinition<AgencySectionModel> = new SectionDefinition<AgencySectionModel>();
    readonly agencyNameField: FieldDefinition<any> = new FieldDefinition<any>(this.agencySection, { label: "Agency Name", isEnabled: true });
    readonly agencyOriField: FieldDefinition<any> = new FieldDefinition<any>(this.agencySection, { label: "Agency Origin", isEnabled: true });
}