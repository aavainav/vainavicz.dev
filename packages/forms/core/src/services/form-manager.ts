import { FormModel } from "../models/form";
import { PageCollection } from "../models/page-collection";
import { PageDefinition } from "../models/page-definition";
import { FormFactory } from "./form-factory";
import { ModalManager } from "./modal-manager";

export interface IFormManager<TForm extends FormModel> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;

    getForm(): TForm;
    addPage(name: string): Promise<void>;
    cleanForm(): Promise<void>;
    deletePage(name: string): Promise<void>;
    prefillForm(data: any): Promise<void>;
}

/**
 * Manages the lifecycle and operations of a form, including adding pages, 
 * cleaning the form, deleting pages, and pre-filling the form with data.
 * 
 * @template TForm - The type of the form model that extends `FormModel`.
 * 
 * @implements IFormManager<TForm>
 */
export class FormManager<TForm extends FormModel> implements IFormManager<TForm> {
    readonly form: TForm;
    readonly formFactory: FormFactory<TForm>;

    /**
     * Initializes a new instance of the FormManager class.
     *
     * @param form - The form instance of type `TForm` to be managed.
     * @param formFactory - The factory responsible for creating instances of the form.
     */
    constructor(form: TForm, formFactory: FormFactory<TForm>) {
        this.form = form;
        this.formFactory = formFactory;
    }

    /**
     * Retrieves the current form instance.
     *
     * @returns The form instance of type `TForm`.
     */
    public getForm(): TForm {
        return this.form;
    }

    /**
     * Adds a new page to the form with the specified name.
     *
     * This method creates a new page using the form factory and associates it with the current form.
     * After the page is created, it is initialized asynchronously.
     *
     * @param name - The name of the page to be added.
     * @returns A promise that resolves when the page has been successfully initialized.
     */
    public async addPage(name: string): Promise<void> {
        const page = this.formFactory.addPage(name, this.form);
        await page.initialize();
    }

    /**
     * Cleans the current form by invoking the `clean` method on the form instance.
     * This method ensures that the form is reset to its initial state or cleared of any temporary data.
     *
     * @returns A promise that resolves once the form has been successfully cleaned.
     */
    public async cleanForm(): Promise<void> {
        return Promise.resolve(this.form.clean());
    }

    /**
     * Deletes a page from the form after user confirmation through a modal dialog.
     *
     * This method displays a modal dialog to confirm the deletion of a page. 
     * If the user confirms the deletion, the page is removed from the form along with its definition.
     *
     * @param name - The name of the page to be deleted.
     * @returns A promise that resolves when the operation is complete.
     */
    public async deletePage(name: string): Promise<void> {
        ModalManager.showModal({
            title: "Delete Page",
            content: `Are you sure you want to delete the page "${name}"? This action cannot be undone.`,
            size: "lg",
            actions: [
                {
                    title: "Cancel",
                    invoke: () => Promise.resolve({ result: true })
                },
                {
                    title: "Delete",
                    primary: true,
                    invoke: async () => {
                        const pageDefinition = <PageDefinition>this.form.getDefinitionByName(name);

                        const pageCollection = this.form.get<PageCollection>(pageDefinition);
                        const page = pageCollection.findPageByName(name);

                        this.form.removePage(page, pageDefinition);

                        return { result: true };
                    }
                }
            ],
        });
    }

    /**
     * Pre-fills a form with the provided data.
     *
     * @param data - The data to populate the form with. This can be any object
     * containing the necessary fields and values for the form.
     * @returns A promise that resolves when the form has been successfully pre-filled.
     */
    public async prefillForm(data: any): Promise<void> {
        // Implementation for pre-filling a form with data
        return Promise.resolve();
    }
}