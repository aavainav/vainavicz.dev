import { ICrash, CrashForm, FormModel, PageCollection, PageDefinition } from "@forms/core";
import { ComponentDemoPage } from "./component-demo-page";
import { ComponentDemoSchema } from "./component-demo-schema";
import { ComponentDemoPageTwo } from "./component-demo-page-two";

export interface IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {
    readonly page1: PageDefinition<ComponentDemoPage>;
    readonly page2: PageDefinition<ComponentDemoPageTwo>;

    getPage1Collection(): PageCollection;
    getPage2Collection(): PageCollection;
}

/**
 * Represents the model for the Component Demo, extending the base `FormModel` class
 * and implementing the `IComponentDemo` interface. This model is responsible for
 * managing the data and behavior of the Component Demo form.
 * @template ComponentDemoModel - The type of the component demo model.
 * @extends FormModel
 * @implements IComponentDemo
 */
export class ComponentDemoModel extends CrashForm implements IComponentDemoModel {
    private schema: ComponentDemoSchema = FormModel.getSchema<ComponentDemoSchema>(ComponentDemoSchema.symbol);
    readonly page1: PageDefinition<ComponentDemoPage> = this.schema.page1;
    readonly page2: PageDefinition<ComponentDemoPageTwo> = this.schema.page2;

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

    /**
     * Retrieves crash data.
     * 
     * @returns {ICrash} The crash data.
     * @throws {Error} Always throws an error indicating that this method is not supported 
     * in the `ComponentDemoModel`.
     */
    public getCrashData(): ICrash {
        throw new Error("Method is not supported in the ComponentDemoModel.");
    }

    /**
     * Sets the crash number in the crash form.
     * 
     * @throws {Error} Always throws an error stating the method is not supported.
     */
    public setCrashNumber(): void {
        throw new Error("Method is not supported in the ComponentDemoModel.");
    }

    /**
     * Sets the date of the crash in the crash form.
     * 
     * @throws {Error} Always throws an error stating the method is not supported.
     */
    public setDateOfCrash(): void {
        throw new Error("Method is not supported in the ComponentDemoModel.");
    }

    /**
     * Sets the time of the crash in the crash form.
     * 
     * @throws {Error} Always throws an error stating the method is not supported.
     */
    public setTimeOfCrash(): void {
        throw new Error("Method is not supported in the ComponentDemoModel.");
    }
}