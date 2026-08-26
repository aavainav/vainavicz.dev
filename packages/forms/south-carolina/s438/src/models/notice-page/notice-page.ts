import { PageModel } from "@forms/core";

export interface INoticePage {
}

export interface INoticePageModel extends INoticePage {
}

/**
 * Represents the notice page model for a s438 form.
 * Extends the `PageModel` class and implements the `INoticePageModel` interface.
 * 
 * This class provides a structure for defining and accessing sections
 * within a s438 form page.
 */
export class NoticePageModel extends PageModel implements INoticePageModel {
}
