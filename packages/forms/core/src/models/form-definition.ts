import { IDefinition, Definition } from "./definition";
import { IForm, FormModel } from "./form";
import { IPageDefinition, PageDefinition } from "./page-definition";

export interface IFormDefinition extends IDefinition<IForm> {
}

export class NotSupportedError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, NotSupportedError.prototype);
    }
}

export class FormDefinition<TForm extends FormModel> extends Definition<IForm> implements IFormDefinition {
    constructor(formDefinition: IFormDefinition) {
        super(
            formDefinition.id || crypto.randomUUID(),
            formDefinition.name,
            formDefinition.valueType,
            formDefinition.parent
        );
    }

    public registerPage(pageDefinition: IPageDefinition): void {
        this.registerChild(pageDefinition);
    }

    protected createNew(): TForm {
        throw new NotSupportedError("Creating new form elements is not supported. Use new <FormModel>() instead.");
    }
}   