import { ComponentType } from "react";
import { IFormCatalogItem, IFormCatalogService, IFormComponentProps } from "@forms/catalog";
import { IForm, FormFactory, FormModel } from "@forms/core";
import { createService, Singleton } from "@shrub/core";

import { IReportViewerData, IReportViewerOptions } from "../options";
import { INavigationRegistrationService, IReportViewerRoute } from "./navigation";

type Mutable<T> = { -readonly [P in keyof T]: T[P] };

export const IReportViewerService = createService<IReportViewerService>("forms-report-viewer-service");
export const IReportViewerRegistrationService = createService<IReportViewerRegistrationService>("forms-report-viewer-registration-service");

/** Defines the route/request context a form was loaded under (e.g. matched route params and the current query string), so a data provider can resolve a specific record. */
export interface IFormDataContext {
    readonly params: Readonly<Record<string, string | undefined>>;
    readonly searchParams: URLSearchParams;
}

/** Identifies a specific catalog form to load, for hosts that are already bound to one form rather than resolving it from the loaded data. */
export interface IFormReportIdentity {
    readonly name?: string;
    readonly version?: string;
}

/** Describes a form resolved from the form catalog and ready to render. */
export interface IInitialForm {
    /** The catalog item the form was resolved from; it carries the identity a saved report must be stamped with. */
    readonly catalogItem: IFormCatalogItem;
    /** The form model. */
    readonly form: FormModel;
    /** The form factory used to create the form, and pages. */
    readonly formFactory: FormFactory;
    /** The component used to render the form. */
    readonly Component: ComponentType<IFormComponentProps>;
}

/** Defines a host-supplied source of report data. Implementations are responsible for fetching from whatever source(s) they need and mapping the result into the shape the target form expects. */
export interface IFormDataProvider {
    getData(context: IFormDataContext): Promise<IReportViewerData | undefined>;
}

/** Defines a host-supplied destination for report data. Implementations own persistence and any mapping back into the host's own record shape; the report viewer only hands the data over. */
export interface IFormDataSink {
    saveData(data: IReportViewerData, context: IFormDataContext): Promise<void>;
}

export interface IReportViewerService {
    /** Gets whether forms should render read-only by default, from the module options/settings. */
    readonly isReadOnly: boolean;
    /** Gets the forms registered with this report viewer. */
    getForms: () => Promise<Array<IFormRegistration>>;
    /** Gets the report data to load for the given context, from the registered data provider if one exists, otherwise falling back to the static data supplied via module options/settings. */
    getData: (context: IFormDataContext) => Promise<IReportViewerData | undefined>;
    /** Loads the catalog form matching `identity` (or, when omitted, the given data's `name`/`version`) and populates it with that data. */
    loadForm: (data: IReportViewerData | undefined, identity?: IFormReportIdentity) => Promise<IInitialForm | undefined>;
    /**
     * Resolves the report data for the given context, loads the matching catalog form, and populates it with that data.
     * When `identity` is omitted, the catalog form is resolved from the loaded data's `name`/`version` instead.
     */
    loadFormReport: (context: IFormDataContext, identity?: IFormReportIdentity) => Promise<IInitialForm | undefined>;
    /**
     * Extracts report data from the given form and hands it to the registered data sink, if one exists. The data
     * is returned whether or not a sink consumed it, so a host that persists the data itself can use this too.
     */
    saveForm: (form: FormModel, catalogItem: IFormCatalogItem, context: IFormDataContext) => Promise<IReportViewerData>;
}

/** Defines the model for registering a form with the report viewer. */
export interface IFormRegistration extends IForm {
    /** The route for the form. The route will handle loading/initializing a form. */
    readonly route: IReportViewerRoute;
}

/** Defines a service for registering forms with the report viewer. */
export interface IReportViewerRegistrationService {
    registerForm: (registration: IFormRegistration) => void;
    /** Registers the provider responsible for supplying report data to load. Only one provider may be registered. */
    registerDataProvider: (provider: IFormDataProvider) => void;
    /** Registers the sink responsible for persisting saved report data. Only one sink may be registered. */
    registerDataSink: (sink: IFormDataSink) => void;
}

@Singleton
export class ReportViewerService implements IReportViewerService, IReportViewerRegistrationService {
    private readonly _forms: Map<string, IFormRegistration> = new Map<string, IFormRegistration>();
    private readonly _dataProvider?: IFormDataProvider;
    private readonly _dataSink?: IFormDataSink;

    constructor(
        @IFormCatalogService private readonly formCatalogService: IFormCatalogService,
        @INavigationRegistrationService private readonly navigationRegistrationService: INavigationRegistrationService,
        @IReportViewerOptions private readonly options: IReportViewerOptions) {
    }

    get forms(): Array<IFormRegistration> {
        return Array.from(this._forms.values());
    }

    get isReadOnly(): boolean {
        return this.options.isReadOnly ?? false;
    }

    async getForms(): Promise<Array<IFormRegistration>> {
        return this.forms;
    }

    async getData(context: IFormDataContext): Promise<IReportViewerData | undefined> {
        return this._dataProvider ? await this._dataProvider.getData(context) : this.options.data;
    }

    async loadForm(data: IReportViewerData | undefined, identity?: IFormReportIdentity): Promise<IInitialForm | undefined> {
        const name = identity?.name ?? data?.name;
        if (!name) {
            return undefined;
        }
    
        const catalogItem = await this.formCatalogService.get(name, identity?.version ?? data?.version);
        const Component = await catalogItem.component();
        const formFactory = new catalogItem.formFactory();
        let form = await formFactory.createForm().initialize();
    
        if (data && catalogItem.populate) {
            form = await catalogItem.populate(form, data);
        }

        return { catalogItem, form, formFactory, Component };
    }

    async loadFormReport(context: IFormDataContext, identity?: IFormReportIdentity): Promise<IInitialForm | undefined> {
        const data = await this.getData(context);
        return this.loadForm(data, identity);
    }

    async saveForm(form: FormModel, catalogItem: IFormCatalogItem, context: IFormDataContext): Promise<IReportViewerData> {
        const values = catalogItem.extract ? await catalogItem.extract(form) : {};

        // a form model never assigns its own name/version, so the identity is stamped from the catalog item the
        // form was resolved under; without it, saved data could not be resolved back to a form by loadForm.
        const data: IReportViewerData = {
            ...values,
            name: catalogItem.name,
            description: catalogItem.description,
            status: form.status,
            type: form.type,
            version: catalogItem.version
        };

        await this._dataSink?.saveData(data, context);

        return data;
    }

    registerForm(registration: IFormRegistration): void {
        if (this._forms.has(registration.name)) {
            throw new Error(`A form with the name of ${registration.name} has already been registered with the report viewer.`);
        }

        this.navigationRegistrationService.registerChildRoute("report-viewer", registration.route);
        this._forms.set(registration.name, registration);
    }

    registerDataProvider(provider: IFormDataProvider): void {
        if (this._dataProvider) {
            throw new Error("A data provider has already been registered with the report viewer.");
        }

        (<Mutable<IFormDataProvider | undefined>>this._dataProvider) = provider;
    }

    registerDataSink(sink: IFormDataSink): void {
        if (this._dataSink) {
            throw new Error("A data sink has already been registered with the report viewer.");
        }

        (<Mutable<IFormDataSink | undefined>>this._dataSink) = sink;
    }
}