import { IForm } from "@forms/core";
import { createService, Singleton } from "@shrub/core";

import { IReportViewerData, IReportViewerOptions } from "../options";
import { INavigationRegistrationService, IReportViewerRoute } from "./navigation";

export const IReportViewerService = createService<IReportViewerService>("forms-report-viewer-service");
export const IReportViewerRegistrationService = createService<IReportViewerRegistrationService>("forms-report-viewer-registration-service");

/** Defines the route/request context a form was loaded under (e.g. matched route params and the current query string), so a data provider can resolve a specific record. */
export interface IFormDataContext {
    readonly params: Readonly<Record<string, string | undefined>>;
    readonly searchParams: URLSearchParams;
}

/** Defines a host-supplied source of report data. Implementations are responsible for fetching from whatever source(s) they need and mapping the result into the shape the target form expects. */
export interface IFormDataProvider {
    getData(context: IFormDataContext): Promise<IReportViewerData | undefined>;
}

export interface IReportViewerService {
    getForms: () => Promise<Array<IFormRegistration>>;
    /** Gets the report data to load for the given context, from the registered data provider if one exists, otherwise falling back to the static data supplied via module options/settings. */
    getData: (context: IFormDataContext) => Promise<IReportViewerData | undefined>;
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
}

@Singleton
export class ReportViewerService implements IReportViewerService, IReportViewerRegistrationService {
    private readonly _forms: Map<string, IFormRegistration> = new Map<string, IFormRegistration>();
    private _dataProvider?: IFormDataProvider;

    constructor(
        @INavigationRegistrationService private readonly navigationRegistrationService: INavigationRegistrationService,
        @IReportViewerOptions private readonly options: IReportViewerOptions) {
    }

    get forms(): Array<IFormRegistration> {
        return Array.from(this._forms.values());
    }

    async getForms(): Promise<Array<IFormRegistration>> {
        return this.forms;
    }

    async getData(context: IFormDataContext): Promise<IReportViewerData | undefined> {
        return this._dataProvider ? await this._dataProvider.getData(context) : this.options.data;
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

        this._dataProvider = provider;
    }
}