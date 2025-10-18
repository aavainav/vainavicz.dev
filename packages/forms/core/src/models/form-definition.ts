import { EntityConstructor } from "./entity";
import { IDefinition, Definition } from "./definition";
import { FormModel } from "./form";
import { IPageDefinition } from "./page-definition";

export type FormDefinitionConstructor<TDefinition extends FormDefinition = FormDefinition> = new (
    name: string,
    ctor: EntityConstructor<TDefinition>
) => TDefinition;

export interface IFormDefinition extends IDefinition {
}

export class NotSupportedError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, NotSupportedError.prototype);
    }
}

export class FormDefinition<TForm extends FormModel = FormModel> extends Definition implements IFormDefinition {
    constructor(name: string, ctor: EntityConstructor<Definition>) {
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

    public createNew(): FormModel {
        throw new NotSupportedError("FormDefinition.createNew is not supported. Use FormModel constructor instead.");
    }
}