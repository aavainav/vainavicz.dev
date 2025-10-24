import { FormModel, PageDefinition } from "@forms/core";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoDefinition } from "./component-demo-definition";

export interface IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {
    readonly page1: PageDefinition<ComponentDemoPage>;
}

/**
 * Represents the model for the Component Demo, extending the base `FormModel` class
 * and implementing the `IComponentDemo` interface. This model is responsible for
 * managing the data and behavior of the Component Demo form.
 *
 * @extends FormModel
 * @implements IComponentDemo
 */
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

    /**
     * Retrieves the data for the first page of the component demo.
     *
     * @returns {ComponentDemoPage} The data associated with the first page.
     */
    public getPage1() {
        return this.get<ComponentDemoPage>(this.page1);
    }
}