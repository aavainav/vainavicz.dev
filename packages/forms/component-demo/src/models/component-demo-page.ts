import { FormModel, PageModel, SectionDefinition } from "@forms/core";
import { ComponentDemoSection } from "./component-demo-section";
import { ComponentDemoSchema } from "./component-demo-schema";
import { ComponentPersonDropzone } from "./dropzones/component-person-dropzone";
import { ComponentVehicleDropzone } from "./dropzones/component-vehicle-dropzone";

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
    private schema: ComponentDemoSchema = FormModel.getSchema<ComponentDemoSchema>(ComponentDemoSchema.symbol);
    public readonly section1: SectionDefinition<ComponentDemoSection> = this.schema.section1;

    /**
     * Asynchronously initializes the component page model.
     *
     * @returns A promise that resolves when the initialization is complete.
     */
    public async initialize(): Promise<void> {
        this.registerDropzones();
        await super.initialize();
    }

    /**
     * Retrieves the first section of the component demo page.
     *
     * @returns {ComponentDemoSection} The first section of the component demo page.
     */
    public getSection1(): ComponentDemoSection {
        return this.get<ComponentDemoSection>(this.section1);
    }

    private registerDropzones(): void {
        const personDropzone = new ComponentPersonDropzone(this, this.schema);
        const vehicleDropzone = new ComponentVehicleDropzone(this, this.schema);
        this.setDropzone(personDropzone.name, personDropzone);
        this.setDropzone(vehicleDropzone.name, vehicleDropzone);
    }
}