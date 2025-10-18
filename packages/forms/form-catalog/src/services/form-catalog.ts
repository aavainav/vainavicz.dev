import { Component } from "vue";
import { EntityConstructor, FormDefinition, FormModel } from "@forms/core";
import { IService } from "@forms/services";

export type FormCatalogItemModelConstructor<TForm extends FormModel = FormModel> = new () => TForm;
export type FormCatalogItemDefinitionConstructor<TDefinition extends FormDefinition = FormDefinition> = new (
    name: string,
    ctor: EntityConstructor<TDefinition>
) => TDefinition;

type FormCatalogItemInitializer<T> = {
    readonly register: (callback: (configurator: IFormCatalogItemConfigurator) => T) => void;
};

export function createConfig<T>(): IFormCatalogItemConfigurationType<T> {
    return { key: Symbol() };
}

export interface IFormCatalogItemConfigurationType<T> {
    readonly key: symbol;
}

export interface IFormCatalogItem<
    TModel extends FormModel = FormModel,
    TDefinition extends FormDefinition = FormDefinition
> {
    readonly name: string;
    readonly description: string;
    readonly version: string;

    readonly ctor: FormCatalogItemModelConstructor<TModel>;
    readonly definitionCtor: FormCatalogItemDefinitionConstructor<TDefinition>;
    readonly component: Component;
    initialize?: (init: IFormCatalogItemInitializer) => void;
}

type ConfigurationEntry = {
    readonly callback: (configurator: IFormCatalogItemConfigurator) => any;
    readonly catalogItem: IFormCatalogItem;
};

export interface IFormCatalogItemConfiguration {
    get<T>(type: IFormCatalogItemConfigurationType<T>): T;
}

export interface IFormCatalogItemConfigurator {
    readonly config: IFormCatalogItemConfiguration;
    readonly next: () => Promise<void>;
}

export interface IFormCatalogItemInitializer {
    config<T>(type: IFormCatalogItemConfigurationType<T>): FormCatalogItemInitializer<T>;
}

export interface IFormCatalog extends IService {
    readonly catalogItems: ReadonlyMap<string, ReadonlyMap<string, IFormCatalogItem>>;
    readonly get: (name: string, version?: string) => Promise<IFormCatalogItem>;
    readonly getLatestVersions: () => Promise<Map<string, IFormCatalogItem>>;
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

    static useCatalogItems(formCatalogItems: IFormCatalogItem[]): FormCatalogLoader {
        return new FormCatalogLoader().useCatalogItems(formCatalogItems);
    }

    async load(): Promise<IFormCatalog> {
        this.ensureNotLoaded();

        // Sort the catalog for each form type in descending order of version.
        this.formCatalog.forEach((versionMap, name) => {
            const sortedVersions = Array.from(versionMap.keys()).sort((a, b) => b.localeCompare(a));
            const sortedMap = new Map<string, IFormCatalogItem>();
            sortedVersions.forEach(version => {
                sortedMap.set(version, versionMap.get(version)!);
            });
            this.formCatalog.set(name, sortedMap);
        });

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
            name: "form-catalog",
            catalogItems: this.formCatalog,
            get: async (name: string, version?: string): Promise<IFormCatalogItem> => {
                const versionMap = this.formCatalog.get(name);

                if (!versionMap) {
                    throw new Error(`Form type with name ${name} not found in catalog.`);
                }

                if (version) {
                    const item = versionMap.get(version);

                    if (!item) {
                        throw new Error(`Form type with name ${name} and version ${version} not found in catalog.`);
                    }

                    return item;
                }

                // Return the latest version if no version is specified. The map is sorted in descending order, so the first entry is the latest version.
                const iteratorResult = versionMap.entries().next();
                const value = iteratorResult.value;

                if (!value) {
                    throw new Error(`No versions found for form type with name ${name}.`);
                }

                return value[1];
            },
            getLatestVersions: async (): Promise<Map<string, IFormCatalogItem>> => {
                const latestVersions = new Map<string, IFormCatalogItem>();
                this.formCatalog.forEach((versionMap, name) => {
                    const iteratorResult = versionMap.entries().next();
                    const value = iteratorResult.value;

                    if (!value) {
                        throw new Error(`No versions found for form type with name ${name}.`);
                    }

                    latestVersions.set(name, value[1]);
                });

                return latestVersions;
            },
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
        if (!this.formCatalog.has(catalogItem.name)) {
            this.formCatalog.set(catalogItem.name, new Map<string, IFormCatalogItem>());
        }

        const versionMap = this.formCatalog.get(catalogItem.name)!;

        if (versionMap.has(catalogItem.version)) {
            throw new Error(`Form type with name ${catalogItem.name} and version ${catalogItem.version} is already registered.`);
        }

        versionMap.set(catalogItem.version, catalogItem);
    }

    private ensureNotLoaded(): void {
        if (this.isLoaded) {
            throw new Error("Form catalog items have already been loaded.");
        }
    }
}