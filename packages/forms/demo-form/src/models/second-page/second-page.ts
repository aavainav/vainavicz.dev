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

    get headerSection(): HeaderSectionModel {
        return this.sections["headerSection"] as HeaderSectionModel;
    }

    static create(title: string, isDefault: boolean): SecondPageModel {
        return PageModel.initialize<SecondPageModel>(
            SecondPageModel,
            { 
                title,
                isDefault,
                pageNumber: 1,
                sections: { 
                    headerSection: HeaderSectionModel.create("Header Section")
                }
            }
        );
    }
}
