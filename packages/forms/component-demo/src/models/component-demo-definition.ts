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
    readonly inputField1: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-1", this.section1, StringFieldModel);
    readonly inputField2: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-2", this.section1, StringFieldModel);
    readonly inputField3: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-3", this.section1, StringFieldModel);
    readonly inputField4: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-4", this.section1, StringFieldModel);
    readonly inputField5: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-5", this.section1, StringFieldModel);
    readonly inputField6: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-6", this.section1, StringFieldModel);
    readonly inputField7: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-7", this.section1, StringFieldModel);
    readonly inputField8: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-8", this.section1, StringFieldModel);
    readonly inputField9: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-9", this.section1, StringFieldModel);
    readonly inputField10: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-10", this.section1, StringFieldModel);
}