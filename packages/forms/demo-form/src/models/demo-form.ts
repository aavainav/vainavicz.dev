import { IForm, IPage, FormModel } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";

export interface IDemoForm extends IForm {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
}

export interface IDemoFormAttributes extends Omit<IDemoForm, "id" | "revision"> {
}

export interface IDemoFormModelAttributes extends IDemoForm {
}

export interface IDemoFormModel extends IDemoForm {
}

export class DemoFormModel extends FormModel implements IDemoForm {
    public id: string;
    public name: string;
    public description?: string;
    public pages: IPage[] = [];
    public version: string;

    constructor(form?: IDemoForm) {
        super({
            id: form?.id ?? "default-id",
            name: "",
            version: "",
            description: form?.description,
            type: "none"
        });

        // Initialize properties with provided form or default values
        this.id = form?.id ?? "default-id";
        this.name = form?.name ?? "Default Name";
        this.description = form?.description;
        this.version = "1.0.0";

        const firstPage: FirstPageModel = new FirstPageModel({
            id: crypto.randomUUID(),
            formId: this.id,
            name: this.name,
            description: this.description
        });

        this.pages.push(firstPage);
    }

    public addPage(page: IPage): void {
        this.pages.push(page);
    }

    public removePage(pageId: string): void {
        this.pages = this.pages.filter(page => page.id !== pageId);
    }

    public getPageById(pageId: string): IPage | undefined {
        return this.pages.find(page => page.id === pageId);
    }
}