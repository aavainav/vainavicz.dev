import { FormModel, PageCollection, PageDefinition } from "@forms/core";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoDefinition } from "./component-demo-definition";
import { ComponentDemoPageTwo } from "./component-demo-page-two";

export interface IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {
    readonly page1: PageDefinition<ComponentDemoPage>;
}

/**
 * Represents the model for the Component Demo, extending the base `FormModel` class
 * and implementing the `IComponentDemo` interface. This model is responsible for
 * managing the data and behavior of the Component Demo form.
 * @template ComponentDemoModel - The type of the component demo model.
 * @extends FormModel
 * @implements IComponentDemo
 */
export class ComponentDemoModel extends FormModel implements IComponentDemoModel {
    private readonly componentDefinition: ComponentDemoDefinition<ComponentDemoModel> = this.getDefinition<ComponentDemoDefinition<ComponentDemoModel>>();
    readonly page1: PageDefinition<ComponentDemoPage> = this.componentDefinition.page1;
    readonly page2: PageDefinition<ComponentDemoPageTwo> = this.componentDefinition.page2;

    /**
     * Retrieves the PageCollection instance associated with `page1`.
     *
     * @returns {PageCollection} The PageCollection instance corresponding to `page1`.
     */
    public getPage1Collection(): PageCollection {
        return this.get<PageCollection>(this.page1);
    }

    /**
     * Retrieves the PageCollection instance associated with `page2`.
     *
     * @returns {PageCollection} The PageCollection instance corresponding to `page2`.
     */
    public getPage2Collection(): PageCollection {
        return this.get<PageCollection>(this.page2);
    }
}