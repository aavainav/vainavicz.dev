import { FieldDefinition, FieldModel, FormDefinition, FormModel, PageDefinition, SectionDefinition } from "@forms/core"
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoSection } from "./component-demo-section";

export class ComponentDemoDefinition<TFormModel extends FormModel> extends FormDefinition<TFormModel> {
    readonly page1: PageDefinition<ComponentDemoPage> = new PageDefinition<ComponentDemoPage>("first-page", this);

    readonly section1: SectionDefinition<ComponentDemoSection> = new SectionDefinition<ComponentDemoSection>("agency-section", this.page1);
    readonly inputField1: FieldDefinition<FieldModel> = new FieldDefinition<FieldModel>("agency-name", this.section1);
    readonly inputField2: FieldDefinition<FieldModel> = new FieldDefinition<FieldModel>("agency-origin", this.section1);
}