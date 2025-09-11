import { EntityModel, IEntity } from "./entity";
import PageModel from "./page";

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

export default abstract class FormModel extends EntityModel implements IForm {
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
}