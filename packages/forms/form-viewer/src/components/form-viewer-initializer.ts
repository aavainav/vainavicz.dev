import { ComponentRegistration } from "@forms/core";
import { DemoFormRegistration } from "@forms/demo-form";

export namespace FormViewerInitializer {
    export async function initialize(): Promise<void> {
        console.log("Initializing Form Viewer...");

        // Start registering form components.
        await ComponentRegistration.register(DemoFormRegistration);
    }
}