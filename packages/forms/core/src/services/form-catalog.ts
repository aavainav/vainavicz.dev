import { IForm } from "../models/form";

export interface IFormCatalogItem {
    readonly form: IForm;
}

export interface IFormCatalogItemDetails extends Pick<IForm, "name" | "description" | "version"> {
}

export interface IFormCatalog {
}

export abstract class FormCatalog implements IFormCatalog {
    private readonly formCatalog: Map<string, IFormCatalogItem> = new Map<string, IFormCatalogItem>();

    public getFormCatalogItemDetails(): ReadonlyArray<IFormCatalogItemDetails> {
        const details: IFormCatalogItemDetails[] = [];
        this.formCatalog.forEach((item) => {
            details.push({
                name: item.form.name,
                description: item.form.description,
                version: item.form.version
            });
        });
        
        return details;
    }
}