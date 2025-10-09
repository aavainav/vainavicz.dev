import { IDefinition, Definition } from "./definition";
import { PageModel } from "./page";

export interface IPageDefinition extends IDefinition {
}

export class PageDefinition<TPage extends PageModel> extends Definition implements IPageDefinition {
    constructor(pageDefinition: IPageDefinition) {
        super(
            pageDefinition.id || crypto.randomUUID(),
            pageDefinition.name,
            pageDefinition.valueType
        );
    }

    protected createPage(): TPage {
        return {} as TPage;
    }
}