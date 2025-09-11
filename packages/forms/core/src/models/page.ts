import { EntityModel, IEntity } from "./entity";
import SectionModel from "./section";

export interface IPage extends IEntity {
    readonly pageNumber: number;
    readonly sections: Map<string, SectionModel>;
}

export default abstract class PageModel extends EntityModel implements IPage {
    readonly pageNumber: number;
    readonly sections: Map<string, SectionModel>;

    constructor(page: IPage) {
        super(page);
        
        this.pageNumber = page.pageNumber;
        this.sections = page.sections;
    }

    abstract get path(): string;

    static initialize<T extends PageModel>(
        this: new (page: IPage) => PageModel,
        name: string,
        title: string
    ): PageModel {
        return new this({
            id: crypto.randomUUID(),
            name,
            title,
            pageNumber: 1,
            sections: new Map<string, SectionModel>()
        });
    }
}