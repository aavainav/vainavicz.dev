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

    getParent(): IEntity | null {
        throw new Error("Method not implemented.");
    }

    static initialize(title: string, parentId: string | null = null): FormModel {
        return new FormModel({
            id: crypto.randomUUID(),
            parentId: parentId,
            title: title,
            status: FormStatus.draft,
            type: FormType.crash,
            version: 1,
            pages: {}
        });
    }
}