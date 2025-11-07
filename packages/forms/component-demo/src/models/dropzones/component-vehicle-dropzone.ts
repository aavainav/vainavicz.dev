import { IVehicleDropzone, PageModel, VehicleDropzone } from "@forms/core";
import { ComponentDemoSchema } from "../component-demo-schema";
import { ComponentDemoSection } from "../component-demo-section";

export interface IComponentVehicleDropzone extends IVehicleDropzone {
}

/**
 * Represents a specialized dropzone component for handling vehicle-related data
 * within the context of the component demo.
 * 
 * @extends VehicleDropzone
 * @implements IComponentVehicleDropzone
 */
export class ComponentVehicleDropzone extends VehicleDropzone implements IComponentVehicleDropzone {
    readonly name: string = "component-vehicle-dropzone";

    /**
     * Constructs an instance of the ComponentVehicleDropzone class.
     * 
     * @param page - The PageModel instance representing the current page.
     * @param schema - The ComponentDemoSchema instance containing the schema definitions.
     */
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