import { IFormFactory, FormFactory, PageModel, PageModelConstructor } from "@forms/core";
import { ComponentDemoModel } from "./models/component-demo-model";
import { ComponentDemoPage } from "./models/component-demo-page";
import { ComponentDemoPageTwo } from "./models/component-demo-page-two";

export interface IComponentDemoFormFactory extends IFormFactory<ComponentDemoModel> {
}

/**
 * A factory class for creating and managing forms related to the `ComponentDemoModel`.
 * This class extends the `FormFactory` base class and implements the `IComponentDemoFormFactory` interface.
 * It provides metadata such as the factory name and version, and defines the page types associated with the form.
 *
 * @template ComponentDemoModel - The model type associated with this form factory.
 * @extends FormFactory<ComponentDemoModel>
 * @implements IComponentDemoFormFactory
 */
export class ComponentDemoFormFactory extends FormFactory<ComponentDemoModel> implements IComponentDemoFormFactory {
    readonly name: string = "component-demo-form-factory";
    readonly version: string = "v2025";

    /**
     * Initializes a new instance of the class and sets the model to `ComponentDemoModel`.
     */
    constructor() {
        super(ComponentDemoModel);
    }

    /**
     * Retrieves the name of the form factory.
     *
     * @returns {string} The name of the form factory.
     */
    public getName(): string {
        return this.name;
    }

    /**
     * Retrieves the version of the form.
     *
     * @returns {string} The version of the form as a string.
     */
    public getVersion(): string {
        return this.version;
    }

    /**
     * Retrieves a map of page types, where each key is a string identifier
     * and the value is a constructor for a specific page model.
     *
     * @returns A `Map` object containing string keys representing page type identifiers
     * and their corresponding `PageModelConstructor` values.
     */
    public getPageTypes(): Map<string, PageModelConstructor<PageModel>> {
        return new Map<string, PageModelConstructor<PageModel>>([
            ["component-demo-page", ComponentDemoPage],
            ["component-demo-page-two", ComponentDemoPageTwo],
        ]);
    }
}