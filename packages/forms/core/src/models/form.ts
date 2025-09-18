import { EntityModel, IEntity } from "./entity";
import PageModel from "./page";
import { ifNullOrUndefined, ifObjectEmpty } from "../utilities/throw";

export enum FormStatus {
    draft = "draft",
    published = "published",
    archived = "archived"
}

export enum FormType {
    crash = "crash",
    citation = "citation"
}

export interface IFormAttributes extends IForm {
}

export interface IForm extends IEntity {
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Map<string, PageModel>;
}

// Note: FormModel is not abstract because we need to be able to instantiate it directly for testing purposes.
export default class FormModel extends EntityModel implements IForm {
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Map<string, PageModel>;

    constructor(form: IForm) {
        super(form);

        this.title = form.title;
        this.status = form.status;
        this.type = form.type;
        this.version = form.version;
        this.pages = form.pages;
    }

    addPage(page: PageModel): void {
        ifObjectEmpty(page, "page");

        this.pages.set(page.id, page);
    }

    removePage(pageId: string): boolean {
        ifNullOrUndefined(pageId, "pageId");
         
        return this.pages.delete(pageId);
    }

    static initialize<T extends FormModel>(
        this: new (form: IForm) => FormModel,
        name: string,
        title: string
    ): FormModel {
        return new this({
            id: crypto.randomUUID(),
            name,
            title,
            status: FormStatus.draft,
            type: FormType.crash,
            version: 1,
            pages: new Map<string, PageModel>()
        });
    }
}