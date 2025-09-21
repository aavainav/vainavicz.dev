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

    static create(name: string, title: string, isDefault: boolean): SecondPageModel {
        return PageModel.initialize<SecondPageModel>(
            SecondPageModel,
            { 
                name, 
                title,
                isDefault,
                pageNumber: 1,
                sections: [
                    HeaderSectionModel.create("headerSection", "Header Section")
                ]
            }
        );
    }
}
