import { FormFactory, PageModel, PageModelConstructor } from "@forms/core";
import { S438FormModel } from "./models/s438-form";

export class S438FormFactory extends FormFactory<S438FormModel> {
    readonly name: string = "S438 Form";
    readonly version: string = "v2025";
    
    constructor() {
        super(S438FormModel);
    }

    public getName(): string {
        return this.name;
    }

    public getVersion(): string {
        return this.version;
    }

    public getPageTypes(): Map<string, PageModelConstructor<PageModel>> {
        return new Map<string, PageModelConstructor<PageModel>>([
            // Add page types here as needed
        ]);
    }
}