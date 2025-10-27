import { 
    ISchema,
    FieldDefinition, 
    FormDefinition,
    PageDefinition,  
    SectionDefinition,
    StringFieldModel
} from "@forms/core"
import { ComponentDemoModel } from "./component-demo-model";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoPageTwo } from "./component-demo-page-two";
import { ComponentDemoSection } from "./component-demo-section";

/**
 * Represents the schema definition for the Component Demo form.
 * This class defines the structure of the form, including its pages, sections, and fields.
 * 
 * The schema is composed of:
 * - A form definition (`formDefinition`) that serves as the root of the form.
 * - Two pages (`page1` and `page2`) that represent different sections of the form.
 * - A section (`section1`) within the first page that groups related fields.
 * - Multiple input fields (`inputField1` to `inputField10`) within the section.
 * 
 * Each field is strongly typed and associated with its parent section, page, and form.
 */
export class ComponentDemoSchema implements ISchema {
    readonly name: string = "component-demo-schema";

    readonly formDefinition: FormDefinition<ComponentDemoModel> = new FormDefinition<ComponentDemoModel>("component-demo-form", ComponentDemoModel);

    readonly page1: PageDefinition<ComponentDemoPage> = new PageDefinition<ComponentDemoPage>("first-page", this.formDefinition, ComponentDemoPage);
    readonly page2: PageDefinition<ComponentDemoPageTwo> = new PageDefinition<ComponentDemoPageTwo>("second-page", this.formDefinition, ComponentDemoPageTwo);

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