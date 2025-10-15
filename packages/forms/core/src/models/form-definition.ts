import { IDefinition, Definition } from "./definition";
import { IForm, FormModel } from "./form";
import { IPageDefinition } from "./page-definition";

export interface IFormDefinition extends IDefinition<IForm> {
    readonly description?: string;
    readonly version?: string;
}

export class NotSupportedError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, NotSupportedError.prototype);
    }
}

export class FormDefinition<TForm extends FormModel> extends Definition<IForm> implements IFormDefinition {
    public readonly description?: string;
    public readonly version?: string;

    constructor(formDefinition: IFormDefinition) {
        super(
            formDefinition.id || crypto.randomUUID(),
            formDefinition.name,
            formDefinition.valueType,
            formDefinition.parent
        );

        this.description = formDefinition.description;
        this.version = formDefinition.version;
        this.registerChild(this);
    }

    public registerPage(pageDefinition: IPageDefinition): void {
        this.registerChild(pageDefinition);
    }
}   