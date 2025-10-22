import { FormModel, PageDefinition } from "@forms/core";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoDefinition } from "./component-demo-definition";

export interface IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {
    readonly page1: PageDefinition<ComponentDemoPage>;
}

export class ComponentDemoModel extends FormModel implements IComponentDemo {
    private readonly page1: PageDefinition<ComponentDemoPage>;

    constructor() {
        super();

        const definition = this.getDefinition() as ComponentDemoDefinition<ComponentDemoModel>; // Ensure definition is set

        if (!definition) {
            throw new Error("ComponentDemoDefinition is not set on the model.");
        }

        this.page1 = definition.page1;
    }

    public getPage1() {
        return this.get<ComponentDemoPage>(this.page1);
    }
}