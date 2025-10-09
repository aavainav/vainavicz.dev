import { IDefinition, Definition } from "./definition";
import { IPage, PageModel } from "./page";

export interface IPageDefinition extends IDefinition<IPage> {
}

export class PageDefinition<TPage extends PageModel> extends Definition<IPage> implements IPageDefinition {
    constructor(pageDefinition: IPageDefinition) {
        super(
            pageDefinition.id || crypto.randomUUID(),
            pageDefinition.name,
            pageDefinition.valueType,
            pageDefinition.parent
        );
    }

    protected createNew(): TPage {
        return {} as TPage;
    }
}