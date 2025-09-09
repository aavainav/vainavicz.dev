import { IPage, PageModel } from "@forms/core";
import { HeaderSectionModel } from "./header-section";

export interface ISecondPage extends IPage {
}

export class SecondPageModel extends PageModel {
    constructor(page: ISecondPage) {
        super(page);
    }

    static initialize(title: string, parentId: string | null): SecondPageModel {
        let page = PageModel.initialize(title, parentId);
        return new SecondPageModel({
            ...page,
            sections: {
                "headerSection": HeaderSectionModel.initialize("Header Section", page.id)
            }
        });
    }
}
