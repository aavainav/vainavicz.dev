// PLACEHOLDER: these @forms/* packages exist in the source project this code was ported from but haven't
// been brought into this monorepo yet. Typed just enough to keep this package compiling until they arrive --
// delete this file (and add the real dependencies back to package.json) once they do.

declare module "@forms/service-registry" {
    export interface IService {
        readonly name: string;
    }

    export class ServiceRegistry {
        static get(): ServiceRegistry;
        registerService(name: string, service: IService): void;
        getService<T = unknown>(name: string): T;
    }
}

declare module "@forms/catalog" {
    import { ComponentType } from "react";
    import { FormModel, PageDefinition, PageModel, Schema, SchemaConstructor } from "@forms/core";
    import { IService } from "@forms/service-registry";

    // Ambient module declarations can't use a relative import for FormFactory, so its shape is
    // duplicated here structurally -- it must stay in sync with ../models/form-factory.ts.
    interface IFormFactoryLike<TForm extends FormModel> {
        readonly name: string;
        readonly version: string;
        createForm(): TForm;
        getPageTypes(): Map<string, PageDefinition<PageModel>>;
    }

    export interface IFormCatalogItem<TForm extends FormModel = FormModel> {
        readonly schema: SchemaConstructor<Schema>;
        readonly formFactory: new () => IFormFactoryLike<TForm>;
        component(): Promise<ComponentType<{ form: TForm; onChange: (form: TForm) => void }>>;
    }

    export interface IFormCatalog extends IService {
        get(id: string): Promise<IFormCatalogItem>;
    }
}

declare module "@forms/ncic" {
    import { ComponentType } from "react";
    export const NcicSearchWindow: ComponentType<{ className?: string }>;
}

declare module "@forms/ticket-book" {
    import { ComponentType } from "react";
    export const TicketBook: ComponentType<{ className?: string }>;
}
