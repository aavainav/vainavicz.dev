import { createService, Singleton } from "@shrub/core";

import { INavigationRegistrationService, IReportViewerRoute } from "./navigation";

export const IReportViewerService = createService<IReportViewerService>("forms-report-viewer-service");
export const IReportViewerRegistrationService = createService<IReportViewerRegistrationService>("forms-report-viewer-registration-service");

export interface IReportViewerService {
    
}

/** Defines the model for a form registration item. */
export interface IFormRegistration {
    readonly name: string;
    readonly description: string;
    readonly version: string;
    /** The route for the form. The route will handle loading/initializing a form. */
    readonly route: IReportViewerRoute;
}

/** Defines a service for registering with the report viewer. */
export interface IReportViewerRegistrationService {
    registerForm: (registration: IFormRegistration) => void;
}

@Singleton
export class ReportViewerService implements IReportViewerService, IReportViewerRegistrationService {
    private readonly _forms: Map<string, IFormRegistration> = new Map<string, IFormRegistration>();

    constructor(
        @INavigationRegistrationService private readonly navigationRegistrationService: INavigationRegistrationService) { 
    }

    registerForm(registration: IFormRegistration): void {
        if (this._forms.has(registration.name)) {
            throw new Error(`A form with the name of ${registration.name} has already been registered with the report viewer.`);
        }

        this.navigationRegistrationService.registerChildRoute("report-viewer", registration.route);
        this._forms.set(registration.name, registration);
    }
}