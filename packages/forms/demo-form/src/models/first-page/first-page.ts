export interface IFirstPage {
    readonly id: string;
    readonly title: string;
    readonly content: string;
    readonly [key: string]: unknown;
}

export interface IFirstPageAttributes extends Omit<IFirstPage, "id" | "revision"> {
}

export interface IFirstPageModelAttributes extends IFirstPage {
}

export interface IFirstPageModel extends IFirstPage {
    [key: string]: unknown;
}   

export class FirstPageModel implements IFirstPage {
    public id: string;
    public title: string;
    public content: string;
    readonly [key: string]: unknown;
    
    constructor(page: IFirstPage) {
        this.id = page.id;
        this.title = page.title;
        this.content = page.content;
    }
}