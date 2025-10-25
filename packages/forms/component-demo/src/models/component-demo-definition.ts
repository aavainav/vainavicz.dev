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
import { ComponentDemoPageTwo } from "./component-demo-page-two";

/**
 * Represents the definition of a component demo form, extending the base `FormDefinition`.
 * This class defines the structure of the form, including its pages, sections, and fields.
 *
 * @template TFormModel - The type of the form model that this definition is based on.
 */
export class ComponentDemoDefinition<TFormModel extends FormModel> extends FormDefinition<TFormModel> {
    readonly page1: PageDefinition<ComponentDemoPage> = new PageDefinition<ComponentDemoPage>("first-page", this, ComponentDemoPage);
    readonly page2: PageDefinition<ComponentDemoPageTwo> = new PageDefinition<ComponentDemoPageTwo>("second-page", this, ComponentDemoPageTwo);

    readonly section1: SectionDefinition<ComponentDemoSection> = new SectionDefinition<ComponentDemoSection>("agency-section", this.page1, ComponentDemoSection);
    readonly inputField1: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-name", this.section1, StringFieldModel);
    readonly inputField2: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("agency-origin", this.section1, StringFieldModel);
}