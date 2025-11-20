import { FormFactory, PageModel, PageModelConstructor } from "@forms/core";
import { DemoFormModel } from "./models/demo-form-model";
import { FirstPageModel } from "./models/first-page/first-page";
import { SecondPageModel } from "./models/second-page/second-page";

export class DemoFormFactory extends FormFactory<DemoFormModel> {
    readonly name: string = "Demo Form";
    readonly version: string = "1.0.0";
    
    constructor() {
        super(DemoFormModel);
    }

    public getName(): string {
        return this.name;
    }

    public getVersion(): string {
        return this.version;
    }

    public getPageTypes(): Map<string, PageModelConstructor<PageModel>> {
        return new Map<string, PageModelConstructor<PageModel>>([
            ["first-page", FirstPageModel],
            ["second-page", SecondPageModel]
        ]);
    }
}