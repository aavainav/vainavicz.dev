import { FormModel } from "../models/form";

export interface IFormManager<TForm extends FormModel> {
    readonly form: TForm;

    addPage(): void;
    cleanForm(): Promise<void>;
    prefillForm(data: any): Promise<void>;
}

export class FormManager<TForm extends FormModel> implements IFormManager<TForm> {
    readonly form: TForm;

    constructor(form: TForm) {
        this.form = form;
    }

    addPage(): void {
        // Implementation for adding a page to the form
    }

    cleanForm(): Promise<void> {
        return Promise.resolve(this.form.clean());
    }

    prefillForm(data: any): Promise<void> {
        // Implementation for pre-filling a form with data
        return Promise.resolve();
    }
}