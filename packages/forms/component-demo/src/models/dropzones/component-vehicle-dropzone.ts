import { IVehicleDropzone, PageModel, VehicleDropzone } from "@forms/core";
import { ComponentDemoSchema } from "../component-demo-schema";
import { ComponentDemoSection } from "../component-demo-section";

export interface IComponentVehicleDropzone extends IVehicleDropzone {
}

export class ComponentVehicleDropzone extends VehicleDropzone implements IComponentVehicleDropzone {
    readonly name: string = "component-vehicle-dropzone";

    constructor(page: PageModel, schema: ComponentDemoSchema) {
        super(
            page, 
            page.get<ComponentDemoSection>(schema.section1),
            // TODO: Add fields for vehicle to drop too
            page.get<ComponentDemoSection>(schema.section1).getInputField10(),
            page.get<ComponentDemoSection>(schema.section1).getInputField11(),
            page.get<ComponentDemoSection>(schema.section1).getInputField12(),
        );
    }
}