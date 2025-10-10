export type FormConstructor<T> = { new(): T };

export interface IFormFactory<TForm> {
    readonly name: string;
    readonly version: string;

    getFormName(): string;
    getFormVersion(): string;
    addForm(): TForm;
    addPage(): void;
    createForm(): TForm;
}

export abstract class FormFactory<TForm> implements IFormFactory<TForm> {
    abstract readonly name: string;
    abstract readonly version: string;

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

    public addForm(): TForm {
        return this.createForm();
    }

    public addPage(): void {
        // Logic to add a page to the form can be implemented here.
    }

    public createForm(): TForm {
        if (!this.ctor) {
            throw new Error("Form constructor is not defined. Cannot create form instance.");
        }

        return new this.ctor();
    }
}  