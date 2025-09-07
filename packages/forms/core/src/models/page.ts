import { IEntity } from "./entity";
import { ISection } from "./section";

export interface IPage extends IEntity {
    readonly id: string;
    readonly parentId: string | null;

    readonly title: string;
    readonly pageNumber: number;
    readonly sections: Record<string, ISection>;
}

export abstract class PageModel implements IPage {
    readonly id: string;
    readonly parentId: string | null = null;
    
    readonly title: string;
    readonly pageNumber: number;
    readonly sections: Record<string, ISection>;

    constructor(page: IPage) {
        this.id = page.id;
        this.parentId = page.parentId;
        this.title = page.title;
        this.pageNumber = page.pageNumber;
        this.sections = page.sections;
    }

    static initialize(title: string, parentId: string | null): IPage {
        return {
            id: crypto.randomUUID(),
            title: title,
            pageNumber: 1,
            parentId: parentId,
            sections: {}
        };
    }
}