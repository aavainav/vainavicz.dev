import { FormFactory, PageModel, PageModelConstructor } from "@forms/core";
import { FrontPageModel } from "./models/front-page/front-page";
import { NoticePageModel } from "./models/notice-page/notice-page";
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
            ["front-page", FrontPageModel],
            ["notice-page", NoticePageModel]
        ]);
    }
}