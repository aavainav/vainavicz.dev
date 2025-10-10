import { FormFactory } from "@forms/core";
import { ComponentDemoModel } from "./models/component-demo-model";

export class ComponentDemoFactory extends FormFactory<ComponentDemoModel> {
    name: string = "Component Demo Form";
    version: string = "1.0.0";
}