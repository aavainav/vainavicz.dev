import { EntityModel, IEntity } from "./entity";
import SectionModel from "./section";

export interface IPage extends IEntity {
    readonly title: string;
    readonly pageNumber: number;
    readonly sections: Record<string, SectionModel>;
}

export default class PageModel extends EntityModel implements IPage {
    readonly title: string;
    readonly pageNumber: number;
    readonly sections: Record<string, SectionModel>;

    constructor(page: IPage) {
        super(page);
        
        this.title = page.title;
        this.pageNumber = page.pageNumber;
        this.sections = page.sections;
    }

    getParent(): IEntity | null {
        throw new Error("Method not implemented.");
    }

    static initialize(title: string, parentId: string | null): PageModel {
        return new PageModel({
            id: crypto.randomUUID(),
            title: title,
            pageNumber: 1,
            parentId: parentId,
            sections: {}
        });
    }
}