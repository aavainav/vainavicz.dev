import { IDefinition, Definition } from "./definition";
import { FormModel, FormModelConstructor } from "./form";
import { IPageDefinition } from "./page-definition";

export type FormDefinitionConstructor<
    TForm extends FormModel = FormModel,
    TDefinition extends FormDefinition = FormDefinition
> = new (
    name: string,
    ctor: FormModelConstructor<TForm>
) => TDefinition;

export interface IFormDefinition extends IDefinition {
}

export class NotSupportedError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, NotSupportedError.prototype);
    }
}

/**
 * Represents the definition of a form, which serves as a blueprint for creating form models.
 * This class extends the `Definition` class and implements the `IFormDefinition` interface.
 * 
 * @template TForm - The type of the form model that this definition represents.
 * 
 * @extends Definition
 * @implements IFormDefinition
 */
export class FormDefinition<TForm extends FormModel> extends Definition implements IFormDefinition {
    constructor(name: string, ctor: FormModelConstructor<TForm>) {
        super(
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