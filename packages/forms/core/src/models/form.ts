import { EntityModel, IEntity } from "./entity";
import PageModel from "./page";
import { ifNullOrUndefined, ifObjectEmpty } from "../utilities/throw";

export enum FormStatus {
    Draft = "draft",
    Published = "published",
    Archived = "archived"
}

export enum FormType {
    Crash = "crash",
    Citation = "citation"
}

export interface IFormAttributes extends IForm {
}

export interface IForm extends IEntity {
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Array<PageModel>;
}

// Note: FormModel is not abstract because we need to be able to instantiate it directly for testing purposes.
export default class FormModel extends EntityModel implements IForm {
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Array<PageModel>;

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

        this.pages.push(page);
    }

    removePage(pageId: string): boolean {
        ifNullOrUndefined(pageId, "pageId");
         
        const pageIndex = this.pages.findIndex(page => page.id === pageId);
        if (pageIndex === -1) return false;

        this.pages.splice(pageIndex, 1);
        return true;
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
            status: FormStatus.Draft,
            // TODO: Make type configurable.
            type: FormType.Crash,
            version: 1,
            pages: []
        });
    }
}