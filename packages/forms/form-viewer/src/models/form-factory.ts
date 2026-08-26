import { FormModel, PageDefinition, PageModel } from "@forms/core";

/** Minimal local replacement for the FormFactory base class that used to live in @forms/core. */
export interface FormFactory<TForm extends FormModel = FormModel> {
    readonly name: string;
    readonly version: string;
    createForm(): TForm;
    getPageTypes(): Map<string, PageDefinition<PageModel>>;
}
