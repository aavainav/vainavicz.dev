import { IForm, FormModel, PageDefinition, PageCollection } from "@forms/core";
import { S438FormSchema } from "./s438-form-schema";
import { FrontPageModel } from "./front-page/front-page";
import { NoticePageModel } from "./notice-page/notice-page";

export interface IS438Form extends IForm {
}

export interface IS438FormModel extends IS438Form {
    readonly frontPage: PageDefinition<FrontPageModel>;
    readonly noticePage: PageDefinition<NoticePageModel>;
}

/**
 * Represents the S438 form model, which extends the base `FormModel` and implements the `IS438Form` interface.
 * This class provides access to the schema, page definitions, and methods to retrieve collections of page definitions
 * for the front page and notice page models.
 *
 * @extends FormModel
 * @implements IS438Form
 */
export class S438FormModel extends FormModel implements IS438Form {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>("s438-form-schema");
    public readonly frontPage: PageDefinition<FrontPageModel> = this.schema.frontPage;
    public readonly noticePage: PageDefinition<NoticePageModel> = this.schema.noticePage;

    /**
     * Retrieves the collection of page definitions for the front page model.
     * 
     * @returns {PageDefinition<FrontPageModel>} The page definition collection for the front page model.
     */
    public getFrontPageCollection(): PageCollection {
        return this.get<PageCollection>(this.frontPage);
    }

    /**
     * Retrieves the collection of page definitions for the notice page model.
     * 
     * @returns {PageDefinition<NoticePageModel>} The page definition collection for the notice page model.
     */
    public getNoticePageCollection(): PageCollection {
        return this.get<PageCollection>(this.noticePage);
    }
}