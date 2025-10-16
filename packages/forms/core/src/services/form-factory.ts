import { FormModel } from "../models/form";
import { FormDefinition } from "../models/form-definition";

type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export type FormConstructor<TForm extends FormModel> = { new(formDefinition: FormDefinition<TForm>): TForm };

export interface IFormFactory<TForm extends FormModel> {
    readonly name: string;
    readonly version: string;

    getFormName(): string;
    getFormVersion(): string;
    addPage(): void;
    createForm(formDefinition: FormDefinition<TForm>): TForm;
}

export class FormFactory<TForm extends FormModel> implements IFormFactory<TForm> {
    readonly name: string;
    readonly version: string;

    private ctor?: FormConstructor<TForm>;

    constructor(ctor?: FormConstructor<TForm>) {
        this.ctor = ctor ?? undefined;
    }

    public getFormName(): string {
        return this.name;
    }

    public getFormVersion(): string {
        return this.version;
    }

    public setName(name: string): void {
        (this as Mutable<FormFactory<TForm>>).name = name;
    }

    public setVersion(version: string): void {
        (this as Mutable<FormFactory<TForm>>).version = version;
    }

    public addPage(): void {
        // Implementation for adding a page can be added here.
        // This is a placeholder as the actual implementation would depend on the form structure.
    }

    public createForm(formDefinition: FormDefinition<TForm>): TForm {
        if (!this.ctor) {
            throw new Error("Form constructor is not defined. Cannot create form instance.");
        }

        const form: TForm = new this.ctor(formDefinition);
        this.setName((form as any).name || "DefaultFormName");
        this.setVersion((form as any).version || "1.0.0");

        return form;
    }
}  