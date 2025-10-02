import Dropzone from "./drag-and-drop/dropzone";
import { EntityModel, IEntity } from "./entity";
import SectionModel from "./section";

export interface IPage extends IEntity {
    // Indicates if this is the default page and cannot be removed.
    readonly isDefault?: boolean;
    
    readonly pageNumber: number;

    readonly dropzones?: Array<Dropzone>;
    readonly sections: Record<string, SectionModel>;
}

export default abstract class PageModel extends EntityModel implements IPage {
    readonly isDefault: boolean;
    readonly pageNumber: number;
    readonly dropzones: Array<Dropzone> = [];
    readonly sections: Record<string, SectionModel>;

    constructor(page: IPage) {
        super(page);
        
        this.isDefault = page.isDefault ?? false;

        this.pageNumber = page.pageNumber;
        this.sections = page.sections;
    }

    abstract get path(): string;
    
    registerDropzone(dropzone: Dropzone): void {
        this.dropzones.push(dropzone);
    }

    static initialize<T extends PageModel>(
        ctor: new (page: IPage) => T,
        page: IPage
    ): T {
        return new ctor(page);
    }
}