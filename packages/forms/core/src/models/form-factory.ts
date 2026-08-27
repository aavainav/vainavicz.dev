import { FormModel } from "./form";
import { PageDefinition } from "./page-definition";
import { PageModel } from "./page";

export interface FormFactory<TForm extends FormModel = FormModel> {
    readonly name: string;
    readonly version: string;
    createForm(): TForm;
    getPageTypes(): Map<string, PageDefinition<PageModel>>;
}

export type FormFactoryConstructor<TForm extends FormModel = FormModel> = new () => FormFactory<TForm>;
