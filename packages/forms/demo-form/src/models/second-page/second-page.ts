import { IPage, PageModel } from "@forms/core";

export interface ISecondPage extends IPage {
}

export class SecondPageModel extends PageModel implements ISecondPage {
    constructor(page: ISecondPage) {
        super(page);
    }

    get path(): string {
        return "demoForm.pages.secondPage";
    }
}
