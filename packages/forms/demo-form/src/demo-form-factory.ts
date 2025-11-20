import { FormFactory } from "@forms/core";
import { DemoFormModel } from "./models/demo-form-model";

export class DemoFormFactory extends FormFactory<DemoFormModel> {
    readonly name: string = "Demo Form";
    readonly version: string = "1.0.0";
    
}