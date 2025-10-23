import { 
    FieldDefinition, 
    FormDefinition, 
    FormModel, 
    PageDefinition, 
    SectionDefinition,
    StringFieldModel
} from "@forms/core"
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoSection } from "./component-demo-section";

export class ComponentDemoDefinition<TFormModel extends FormModel> extends FormDefinition<TFormModel> {
    readonly page1: PageDefinition<ComponentDemoPage> = new PageDefinition<ComponentDemoPage>("first-page", this);

    readonly section1: SectionDefinition<ComponentDemoSection> = new SectionDefinition<ComponentDemoSection>("agency-section", this.page1);
    readonly inputField1: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-name", this.section1, StringFieldModel);
    readonly inputField2: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-origin", this.section1, StringFieldModel);
}