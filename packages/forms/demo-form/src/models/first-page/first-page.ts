import { IPage, PageModel } from "@forms/core";

export interface IFirstPage extends IPage {
}

export class FirstPageModel extends PageModel {
    constructor(page: IFirstPage) {
        super(page);
    }

    get path(): string {
        return "demoForm.pages.firstPage";
    }
}
