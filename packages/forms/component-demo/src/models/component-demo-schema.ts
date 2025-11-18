import { 
    ISchema,
    BooleanFieldModel,
    FieldDefinition, 
    FormDefinition,
    PageDefinition,
    Schema,
    SectionDefinition,
    StringFieldModel,
    NumberFieldModel
} from "@forms/core"
import { ComponentDemoModel } from "./component-demo-model";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoPageTwo } from "./component-demo-page-two";
import { ComponentDemoSection } from "./component-demo-section";

export interface IComponentDemoSchema extends ISchema {
    readonly formDefinition: FormDefinition<ComponentDemoModel>;

    readonly page1: PageDefinition<ComponentDemoPage>;
    readonly page2: PageDefinition<ComponentDemoPageTwo>;

    readonly section1: SectionDefinition<ComponentDemoSection>;
    readonly inputField1: FieldDefinition<StringFieldModel>;
    readonly inputField2: FieldDefinition<BooleanFieldModel>;
    readonly inputField3: FieldDefinition<BooleanFieldModel>;
    readonly inputField4: FieldDefinition<BooleanFieldModel>;
    readonly inputField5: FieldDefinition<BooleanFieldModel>;
    readonly inputField6: FieldDefinition<BooleanFieldModel>;
    readonly inputField7: FieldDefinition<BooleanFieldModel>;
    readonly inputField8: FieldDefinition<BooleanFieldModel>;
    readonly inputField9: FieldDefinition<BooleanFieldModel>;
    readonly inputField10: FieldDefinition<StringFieldModel>;
    readonly inputField11: FieldDefinition<StringFieldModel>;
    readonly inputField12: FieldDefinition<StringFieldModel>;
    readonly inputField13: FieldDefinition<NumberFieldModel>;
}

/**
 * Represents the schema definition for the component demo form.
 * This class defines the structure of the form, including its pages, sections, and fields.
 * 
 * @implements {IComponentDemoSchema} - The interface that this class implements.
 */
export class ComponentDemoSchema extends Schema implements IComponentDemoSchema {
    readonly formDefinition: FormDefinition<ComponentDemoModel> = new FormDefinition<ComponentDemoModel>("component-demo-form", ComponentDemoModel);

    readonly page1: PageDefinition<ComponentDemoPage> = new PageDefinition<ComponentDemoPage>("first-page", this.formDefinition, ComponentDemoPage);
    readonly page2: PageDefinition<ComponentDemoPageTwo> = new PageDefinition<ComponentDemoPageTwo>("second-page", this.formDefinition, ComponentDemoPageTwo);

    readonly section1: SectionDefinition<ComponentDemoSection> = new SectionDefinition<ComponentDemoSection>("agency-section", this.page1, ComponentDemoSection);
    readonly inputField1: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-1", "Field 1", this.section1, StringFieldModel);
    readonly inputField2: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-2", "Field 2", this.section1, BooleanFieldModel);
    readonly inputField3: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-3", "Field 3", this.section1, BooleanFieldModel);
    readonly inputField4: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-4", "Field 4", this.section1, BooleanFieldModel);
    readonly inputField5: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-5", "Field 5", this.section1, BooleanFieldModel);
    readonly inputField6: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-6", "Field 6", this.section1, BooleanFieldModel);
    readonly inputField7: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-7", "Field 7", this.section1, BooleanFieldModel);
    readonly inputField8: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-8", "Field 8", this.section1, BooleanFieldModel);
    readonly inputField9: FieldDefinition<BooleanFieldModel> = new FieldDefinition<BooleanFieldModel>("input-field-9", "Field 9", this.section1, BooleanFieldModel);
    readonly inputField10: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-10", "Field 10", this.section1, StringFieldModel);
    readonly inputField11: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-11", "Field 11", this.section1, StringFieldModel);
    readonly inputField12: FieldDefinition<StringFieldModel> = new FieldDefinition<StringFieldModel>("input-field-12", "Field 12", this.section1, StringFieldModel);
    readonly inputField13: FieldDefinition<NumberFieldModel> = new FieldDefinition<NumberFieldModel>("input-field-13", "Field 13", this.section1, NumberFieldModel);
}