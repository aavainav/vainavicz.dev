import { ComponentRegistration, FormModel } from "@forms/core";
import { DemoFormFactory, DemoFormModel, DemoFormRegistration } from "@forms/demo-form";

export namespace FormViewerInitializer {
    export async function initialize(): Promise<FormModel> {
        console.log("Initializing Form Viewer...");

        // 1. form selection.
        // 2. form loading.
        // 3. form rendering.

        // Start registering form components.
        await ComponentRegistration.register(DemoFormRegistration);

        const formFactory = new DemoFormFactory(DemoFormModel);
        const form = formFactory.createForm();

        console.log("Created form:", form);

        // You can add more initialization logic here if needed.
        console.log("Form Viewer initialized successfully.");

        return form;
    }
}