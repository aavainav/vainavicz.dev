import { IPage, PageModel } from "@forms/core";
import { HeaderSectionModel } from "./header-section";

export interface ISecondPage extends IPage {
}

export class SecondPageModel extends PageModel {
    constructor(page: ISecondPage) {
        super(page);
    }

    static initialize(title: string): SecondPageModel {
        let page = PageModel.initialize(title);
        return new SecondPageModel({
            ...page,
            sections: {
                "headerSection": HeaderSectionModel.initialize("Header Section")
            }
        });
    }
}
