import { EntityConstructor } from "./entity";
import { IDefinition, Definition } from "./definition";
import { IForm, FormModel } from "./form";
import { IPageDefinition } from "./page-definition";

export interface IFormDefinition extends IDefinition<IForm> {
}

export class NotSupportedError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, NotSupportedError.prototype);
    }
}

export class FormDefinition<TForm extends FormModel = FormModel> extends Definition<TForm> implements IFormDefinition {
    constructor(name: string, ctor: EntityConstructor<TForm>) {
        super(
            crypto.randomUUID(),
            name,
            undefined, // No parent for the form definition
        );

        FormModel.registerDefinition(ctor, this);
    }

    public registerPage(pageDefinition: IPageDefinition): void {
        this.registerChild(pageDefinition);
    }
}