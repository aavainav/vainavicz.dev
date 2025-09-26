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
    readonly pages: Record<string, PageModel>;
}

export default class FormModel extends EntityModel implements IForm {
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Record<string, PageModel>;

    constructor(form: IForm) {
        super(form);

        this.title = form.title;
        this.status = form.status;
        this.type = form.type;
        this.version = form.version;
        this.pages = form.pages;
    }

    addPage(pageName: string, page: PageModel): void {
        ifObjectEmpty(page, "page");

        if (this.pages[pageName]) {
            throw new Error(`A page with the name '${pageName}' already exists in the form.`);
        }

        this.pages[pageName] = page;
    }

    removePage(pageId: string): boolean {
        ifNullOrUndefined(pageId, "pageId");
         
        const pageIndex = Object.values(this.pages).findIndex(page => page.id === pageId);
        if (pageIndex === -1) return false;

        delete this.pages[pageId];
        return true;
    }

    static initialize<T extends FormModel>(
        ctor: new (form: IForm) => T,
        form: IForm
    ): T {
        return new ctor(form);
    }
}