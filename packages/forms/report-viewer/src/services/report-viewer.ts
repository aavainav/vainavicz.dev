import { IForm } from "@forms/core";
import { createService, Singleton } from "@shrub/core";

import { IReportViewerData, IReportViewerOptions } from "../options";
import { INavigationRegistrationService, IReportViewerRoute } from "./navigation";

export const IReportViewerService = createService<IReportViewerService>("forms-report-viewer-service");
export const IReportViewerRegistrationService = createService<IReportViewerRegistrationService>("forms-report-viewer-registration-service");

export interface IReportViewerService {
    getForms: () => Promise<Array<IFormRegistration>>;
    /** Gets the initial report data supplied via module options/settings, if any. */
    getInitialData: () => Promise<IReportViewerData | undefined>;
}

/** Defines the model for registering a form with the report viewer. */
export interface IFormRegistration extends IForm {
    /** The route for the form. The route will handle loading/initializing a form. */
    readonly route: IReportViewerRoute;
}

/** Defines a service for registering forms with the report viewer. */
export interface IReportViewerRegistrationService {
    registerForm: (registration: IFormRegistration) => void;
}

@Singleton
export class ReportViewerService implements IReportViewerService, IReportViewerRegistrationService {
    private readonly _forms: Map<string, IFormRegistration> = new Map<string, IFormRegistration>();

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

    async getInitialData(): Promise<IReportViewerData | undefined> {
        return this.options.data;
    }

    registerForm(registration: IFormRegistration): void {
        if (this._forms.has(registration.name)) {
            throw new Error(`A form with the name of ${registration.name} has already been registered with the report viewer.`);
        }

        this.navigationRegistrationService.registerChildRoute("report-viewer", registration.route);
        this._forms.set(registration.name, registration);
    }
}