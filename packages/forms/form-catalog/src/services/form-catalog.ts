import { Component } from "vue";
import { FormModel, IForm } from "@forms/core";

export type FormCatalogItemConstructor<T extends IFormCatalogItem = IFormCatalogItem> = { new(): T };

type FormCatalogItemInitializer<T> = {
    readonly register: (callback: (configurator: IFormCatalogItemConfigurator) => T) => void;
};

export function createFormCatalogItem<T>(): IFormCatalogItemType<T> {
    return { key: Symbol() };
}

export interface IFormCatalogItemType<T> {
    readonly key: symbol;
}

export interface IFormCatalogItem {
    readonly model: FormModel;
    readonly component: Component;

    initialize?: (init: IFormCatalogItemInitializer) => void;
}

type ConfigurationEntry = {
    readonly callback: (configurator: IFormCatalogItemConfigurator) => any;
    readonly catalogItem: IFormCatalogItem;
};

export interface IFormCatalogItemConfigurator {
    readonly config: IForm;
    readonly next: () => Promise<void>;
}

export interface IFormCatalogItemInitializer {
    config<T>(type: IFormCatalogItemType<T>): FormCatalogItemInitializer<T>;
}

export interface IFormCatalog {
    readonly catalogItems: ReadonlyArray<IFormCatalogItem>;
    readonly get: <T>(type: IFormCatalogItemType<T>) => Promise<T | undefined>;
}

export class FormCatalogLoader {
    private readonly formCatalog: Map<string, Map<string, IFormCatalogItem>> = new Map<string, Map<string, IFormCatalogItem>>();
    private isLoaded?: boolean = false;

    static register(catalogItem: IFormCatalogItem): Promise<IFormCatalog>;
    static register(catalogItems: IFormCatalogItem[]): Promise<IFormCatalog>;
    static register(catalogItemOrItems: IFormCatalogItem | IFormCatalogItem[]): Promise<IFormCatalog> {
        const loader = new FormCatalogLoader();
        const catalogItems = Array.isArray(catalogItemOrItems) ? catalogItemOrItems : [catalogItemOrItems];
        Promise.all(catalogItems.map(catalogItem => loader.registerCatalogItem(catalogItem)));

        return loader.load();
    }

    async load(): Promise<IFormCatalog> {
        this.ensureNotLoaded();

        const configs = new Map<symbol, ConfigurationEntry>();
        this.formCatalog.forEach(catalogItemMap => {
            catalogItemMap.forEach(item => {
                if (item.initialize) {
                    item.initialize({
                        config: type => ({
                            register: callback => configs.set(type.key, { callback, catalogItem: item })
                        })
                    });
                }
            });
        });

        return {
            catalogItems: Array.from(this.formCatalog.values()).flatMap(versionMap => Array.from(versionMap.values())),
            get: async <T>(type: IFormCatalogItemType<T>): Promise<T | undefined> => {
                const entry = configs.get(type.key);
                if (!entry) {
                    return undefined;
                }

                return entry.callback({
                    config: entry.catalogItem.model,
                    next: async () => Promise.resolve()
                }) as T;
            }
        };
    }

    useCatalogItems(catalogItems: IFormCatalogItem[]): this {
        this.ensureNotLoaded();
        
        catalogItems.forEach(item => {
            this.registerCatalogItem(item);
        });

        return this;
    }

    private async registerCatalogItem(catalogItem: IFormCatalogItem): Promise<void> {
        if (!this.formCatalog.has(catalogItem.model.id)) {
            this.formCatalog.set(catalogItem.model.id, new Map<string, IFormCatalogItem>());
        }

        const versionMap = this.formCatalog.get(catalogItem.model.id)!;

        if (versionMap.has(catalogItem.model.version)) {
            return Promise.reject(new Error(`Form with id ${catalogItem.model.id} and version ${catalogItem.model.version} already exists.`));
        }

        versionMap.set(catalogItem.model.version, { model: catalogItem.model, component: catalogItem.component });

        return Promise.resolve();
    }

    private ensureNotLoaded(): void {
        if (this.isLoaded) {
            throw new Error("Form catalog items have already been loaded.");
        }
    }
}