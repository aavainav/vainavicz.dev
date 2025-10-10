import { Entity, IPage } from "@forms/core";

export interface IFirstPage extends IPage {
}

export interface IFirstPageAttributes extends Omit<IFirstPage, "id" | "revision"> {
}

export interface IFirstPageModelAttributes extends IFirstPage {
}

export interface IFirstPageModel extends IFirstPage {
    [key: string]: unknown;
}   

export class FirstPageModel extends Entity implements IFirstPage {
    formId: string;
    name: string;
    description?: string | undefined;
    
    constructor(page: IFirstPage) {
        super();

        this.formId = page.formId;
        this.name = page.name;
        this.description = page.description;
    }
}