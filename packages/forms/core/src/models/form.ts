import { IEntity } from "./entity";
import { IPage } from "./page";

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
    readonly id: string;
    readonly parentId: string | null;
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Record<string, IPage>;
}

export abstract class FormModel implements IForm {
    readonly id: string;
    readonly parentId: string | null = null;
    readonly title: string;
    readonly status: FormStatus;
    readonly type: FormType;
    readonly version: number;
    readonly pages: Record<string, IPage>;

    constructor(form: IForm) {
        this.id = form.id;
        this.title = form.title;
        this.status = form.status;
        this.type = form.type;
        this.version = form.version;
        this.pages = form.pages;
    }

    static initialize(title: string, parentId: string | null = null): IForm {
        return {
            id: crypto.randomUUID(),
            parentId: parentId,
            title: title,
            status: FormStatus.draft,
            type: FormType.crash,
            version: 1,
            pages: {}
        };
    }
}