import { EntityModel, IEntity } from "./entity";
import SectionModel from "./section";

export interface IPage extends IEntity {
    readonly pageNumber: number;
    readonly sections: Array<SectionModel>;
}

export default abstract class PageModel extends EntityModel implements IPage {
    readonly pageNumber: number;
    readonly sections: Array<SectionModel>;

    constructor(page: IPage) {
        super(page);
        
        this.pageNumber = page.pageNumber;
        this.sections = page.sections;
    }

    abstract get path(): string;

    static initialize<T extends PageModel>(
        ctor: new (page: IPage) => T,
        page: IPage
    ): T {
        return new ctor(page);
    }
}