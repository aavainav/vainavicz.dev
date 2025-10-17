import { FieldDefinition, FieldModel, FormModel, PageDefinition, SectionDefinition } from "@forms/core";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoSection } from "./component-demo-section";
import { ComponentDemoDefinition } from "./component-demo-definition";

export interface IComponentDemo {
}

export interface IComponentDemoAttributes extends Omit<IComponentDemo, "id" | "revision"> {
}

export interface IComponentDemoModelAttributes extends IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {
    readonly page1: PageDefinition<ComponentDemoPage>;
    readonly section1: SectionDefinition<ComponentDemoSection>;
    readonly inputField1: FieldDefinition<FieldModel>;
}

export class ComponentDemoModel extends FormModel implements IComponentDemo {
    readonly page1: PageDefinition<ComponentDemoPage>;
    readonly section1: SectionDefinition<ComponentDemoSection>;
    readonly inputField1: FieldDefinition<FieldModel>;

    constructor() {
        super();

        const definition = this.getDefinition() as ComponentDemoDefinition<ComponentDemoModel>; // Ensure definition is set

        if (!definition) {
            throw new Error("ComponentDemoDefinition is not set on the model.");
        }

        this.page1 = definition.page1;
        this.section1 = definition.section1;
        this.inputField1 = definition.inputField1;
    }
}