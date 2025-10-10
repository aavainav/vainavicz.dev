import { Component } from "vue";
import { FormModel, IForm } from "../models/form";

type FormCatalogInitializer<T> = {
    readonly register: (callback: (configurator: IFormCatalogConfigurator) => T) => void;
};

export interface IComponentType<T> {
    readonly key: symbol;
}

export interface IFormCatalogItem<TFormModel> {
    readonly model: TFormModel;
    readonly component: Component;
}
 
export interface IFormCatalogItemDetails extends Pick<IForm, "name" | "description" | "version"> {
}

export interface IFormCatalogConfigurator {
    readonly config: IForm;
    readonly next: () => Promise<void>;
}

export interface IFormCatalogInitializer {
    config<T>(type: IComponentType<T>): FormCatalogInitializer<T>;
}

export interface IFormCatalog  {
}

export class FormCatalog implements IFormCatalog {
    private readonly formCatalog: Map<string, Map<string, IFormCatalogItem<IForm>>> = new Map<string, Map<string, IFormCatalogItem<IForm>>>();

    static register(catalogItem: IFormCatalogItem<FormModel>): Promise<IFormCatalog>;
    static register(catalogItems: IFormCatalogItem<FormModel>[]): Promise<IFormCatalog>;
    static async register(catalogItemOrItems: IFormCatalogItem<FormModel> | IFormCatalogItem<FormModel>[]): Promise<IFormCatalog> {
        const catalog = new FormCatalog();
        const catalogItems = Array.isArray(catalogItemOrItems) ? catalogItemOrItems : [catalogItemOrItems];
        await Promise.all(catalogItems.map(catalogItem => catalog.registerCatalogItem(catalogItem)));
        return catalog;
    }

    public getFormCatalogItemDetails(): ReadonlyArray<IFormCatalogItemDetails> {
        const details: IFormCatalogItemDetails[] = []; 
        this.formCatalog.forEach((itemMap) => {
            itemMap.forEach((item) => {
                details.push({
                    name: item.model.name,
                    description: item.model.description,
                    version: item.model.version
                }); 
            });
        });
        
        return details;
    }

    private async registerCatalogItem(catalogItem: IFormCatalogItem<FormModel>): Promise<void> {
        if (!this.formCatalog.has(catalogItem.model.id)) {
            this.formCatalog.set(catalogItem.model.id, new Map<string, IFormCatalogItem<IForm>>());
        }

        const versionMap = this.formCatalog.get(catalogItem.model.id)!;

        if (versionMap.has(catalogItem.model.version)) {
            return Promise.reject(new Error(`Form with id ${catalogItem.model.id} and version ${catalogItem.model.version} already exists.`));
        }

        versionMap.set(catalogItem.model.version, { model: catalogItem.model, component: catalogItem.component });

        return Promise.resolve();
    }
}