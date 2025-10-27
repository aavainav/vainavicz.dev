import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { ComponentDemoSection } from "./component-demo-section";
import { ComponentDemoSchema } from "./component-demo-schema";

export interface IComponentDemoPage {
    readonly section1: SectionDefinition<ComponentDemoSection>;
}

/**
 * Represents a page model for a component demo.
 * Extends the `PageModel` class and implements the `IComponentDemoPage` interface.
 * 
 * This class provides a structure for defining and accessing sections
 * within a component demo page.
 */
export class ComponentDemoPage extends PageModel implements IComponentDemoPage {
    private schema: ComponentDemoSchema = FormModel.getSchema<ComponentDemoSchema>("component-demo-schema");
    public readonly section1: SectionDefinition<ComponentDemoSection> = this.schema.section1;

    /**
     * Retrieves the first section of the component demo page.
     *
     * @returns {ComponentDemoSection} The first section of the component demo page.
     */
    public getSection1(): ComponentDemoSection {
        return this.get<ComponentDemoSection>(this.section1);
    }
}