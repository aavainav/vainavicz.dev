import { IDefinition, Definition } from "./definition";
import { FormModel, FormModelConstructor } from "./form";
import { IPageDefinition } from "./page-definition";

export type FormDefinitionConstructor<
    TForm extends FormModel,
    TDefinition extends FormDefinition<TForm>
> = new (
    name: string,
    ctor: FormModelConstructor<TForm>
) => TDefinition;

export interface IFormDefinition extends IDefinition {
    registerPage(pageDefinition: IPageDefinition): void;
    createNew(): FormModel;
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
export class FormDefinition<TForm extends FormModel = FormModel> extends Definition implements IFormDefinition {
    /**
     * Creates an instance of a form definition.
     *
     * @param name - The name of the form definition.
     * @param ctor - The constructor function for the form model associated with this definition.
     */
    constructor(name: string, ctor: FormModelConstructor<TForm>) {
        super(
            name,
            undefined, // No parent for the form definition
        );

        FormModel.registerDefinition(ctor, this);
    }

    /**
     * Registers a page definition as a child of the current form definition.
     *
     * @param pageDefinition - The page definition to be registered. It should implement the `IPageDefinition` interface.
     */
    public registerPage(pageDefinition: IPageDefinition): void {
        this.registerChild(pageDefinition);
    }

    /**
     * Creates a new instance of the `FormModel`.
     * 
     * @throws NotSupportedError Always throws an error indicating that this method is not supported.
     * @remarks
     * This method is not intended to be used. Instead, use the `FormModel` constructor directly
     * to create new instances of `FormModel`.
     */
    public createNew(): FormModel {
        throw new NotSupportedError("FormDefinition.createNew is not supported. Use FormModel constructor instead.");
    }
}