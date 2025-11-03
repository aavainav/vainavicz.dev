import { IPage, PageModel } from "@forms/core";

export interface INoticePage extends IPage {
}

export class NoticePageModel extends PageModel {
    constructor(page: INoticePage) {
        super(page);
    }

    get path(): string {
        return "citationForm.pages.noticePage";
    }

    static create(title: string, isDefault?: boolean): NoticePageModel {
        return PageModel.initialize<NoticePageModel>(
            NoticePageModel,
            {
                title: title,
                isDefault: isDefault,
                pageNumber: 2,
                sections: {}
            }
        );
    }
}
