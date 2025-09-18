import { IPage, PageModel } from "@forms/core";
import { HeaderSectionModel } from "./header-section";

export interface ISecondPage extends IPage {
}

export class SecondPageModel extends PageModel implements ISecondPage {
    constructor(page: ISecondPage) {
        super(page);
    }

    get path(): string {
        return "demoForm.pages.secondPage";
    }

    static create(name: string, title: string): SecondPageModel {
        return PageModel.initialize<SecondPageModel>(
            SecondPageModel,
            { 
                id: crypto.randomUUID(), 
                name, 
                title,
                pageNumber: 1,
                sections: [
                    HeaderSectionModel.create("headerSection", "Header Section")
                ]
            }
        );
    }
}
