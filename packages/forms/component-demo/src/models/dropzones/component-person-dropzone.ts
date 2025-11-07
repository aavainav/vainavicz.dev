import { IPersonDropzone, PersonDropzone } from "@forms/core";
import { ComponentDemoSchema } from "../component-demo-schema";
import { ComponentDemoPage } from "../component-demo-page";
import { ComponentDemoSection } from "../component-demo-section";

export interface IComponentPersonDropzone extends IPersonDropzone {
}

/**
 * Represents a specialized dropzone component for handling person-related data
 * within the context of the component demo.
 * 
 * @extends PersonDropzone
 * @implements IComponentPersonDropzone
 */
export class ComponentPersonDropzone extends PersonDropzone implements IComponentPersonDropzone {
    static readonly name: string = "component-person-dropzone";

    /**
     * Constructs an instance of the ComponentPersonDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The ComponentDemoSchema instance containing the schema definitions.
     */
    constructor(page: ComponentDemoPage, schema: ComponentDemoSchema) {
        super(
            page, 
            page.get<ComponentDemoSection>(schema.section1),
            page.get<ComponentDemoSection>(schema.section1).getInputField10(),
            page.get<ComponentDemoSection>(schema.section1).getInputField11(),
            page.get<ComponentDemoSection>(schema.section1).getInputField12(),
        );
    }
}