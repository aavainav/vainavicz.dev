import { IConfiguration, CoreConfiguration } from "@forms/core";
import { DemoFormConfiguration } from "@forms/demo-form";

export class FormViewerConfiguration implements IConfiguration {
    readonly name: string = "form-viewer";
    readonly dependencies = [
        CoreConfiguration,
        DemoFormConfiguration
    ]
}