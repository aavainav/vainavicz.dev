import { IPersonDropzone, PageModel, PersonDropzone } from "@forms/core";
import { ComponentDemoSchema } from "../component-demo-schema";
import { ComponentDemoSection } from "../component-demo-section";

export interface IComponentPersonDropzone extends IPersonDropzone {
}

export class ComponentPersonDropzone extends PersonDropzone implements IComponentPersonDropzone {
    readonly name: string = "component-person-dropzone";

    constructor(page: PageModel, schema: ComponentDemoSchema) {
        super(
            page, 
            page.get<ComponentDemoSection>(schema.section1),
            page.get<ComponentDemoSection>(schema.section1).getInputField10(),
            page.get<ComponentDemoSection>(schema.section1).getInputField11(),
            page.get<ComponentDemoSection>(schema.section1).getInputField12(),
        );
    }
}