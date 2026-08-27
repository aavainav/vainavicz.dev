import { BaseRouteObject, LazyRouteFunction } from "react-router";
import { createService, Singleton } from "@shrub/core";

export const IReportViewerService = createService<IReportViewerService>("forms-report-viewer-service");
export const IReportViewerRegistrationService = createService<IReportViewerRegistrationService>("forms-report-viewer-registration-service");

export interface IReportViewerService {
    
}

/** Defines the model for a form registration item. */
export interface IFormRegistration {
    readonly name: string;
    readonly description: string;
    readonly version: string;

    readonly lazy: LazyRouteFunction<BaseRouteObject>;
}

/** Defines a service for registering with the report viewer. */
export interface IReportViewerRegistrationService {
    registerForm: (registration: IFormRegistration) => void;
}

@Singleton
export class ReportViewerService implements IReportViewerService, IReportViewerRegistrationService {
    private readonly _forms: Map<string, IFormRegistration> = new Map<string, IFormRegistration>();

    registerForm(registration: IFormRegistration): void {
        this._forms.set(registration.name, registration);
    }
}