import { FormModel } from "../models/form";
import { PageModel } from "../models/page";
import { PageDefinition } from "../models/page-definition";
import { FormFactory } from "./form-factory";

export interface IFormManager<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;

    addPage(pageDefinition: PageDefinition): void;
    cleanForm(): Promise<void>;
    deletePage(pageDefinition: PageDefinition): void;
    prefillForm(data: any): Promise<void>;
}

export class FormManager<TForm extends FormModel> implements IFormManager<TForm> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;

    constructor(form: TForm, formFactory: FormFactory<TForm>) {
        this.form = form;
        this.formFactory = formFactory;
    }

    public addPage<TPageDefinition extends PageDefinition>(): void {
        const page = this.formFactory.addPage<TPageDefinition>(this.form);
        page.initialize();
    }

    public async cleanForm(): Promise<void> {
        return Promise.resolve(this.form.clean());
    }

    public deletePage(pageDefinition: PageDefinition): void {
        const page = this.form.get<PageModel>(pageDefinition);

        this.form.removePage(page, pageDefinition);
    }

    public async prefillForm(data: any): Promise<void> {
        // Implementation for pre-filling a form with data
        return Promise.resolve();
    }
}