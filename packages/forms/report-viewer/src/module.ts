import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import { IReportViewerOptions } from "./options";
import { IFormRegistration, IReportViewerRegistrationService, IReportViewerService, ReportViewerService } from "./services";

export const IReportViewerConfiguration = createConfig<IReportViewerConfiguration>();
export interface IReportViewerConfiguration {
    registerForm: (registration: IFormRegistration) => void;
}

/** Defines the report viewer module. This module handles displaying and interacting with reports. */
export class ReportViewerModule implements IModule {
    readonly name = "report-viewer";
    readonly dependencies = [];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IReportViewerOptions>(IReportViewerOptions);
        init.config(IReportViewerConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerForm: registration => services.get<IReportViewerRegistrationService>(IReportViewerRegistrationService).registerForm(registration)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IReportViewerService, ReportViewerService>(IReportViewerService, ReportViewerService);
        registration.register<IReportViewerRegistrationService, ReportViewerService>(IReportViewerRegistrationService, ReportViewerService);
    }

    async configure({ config, options, services, next }: IModuleConfigurator): Promise<void> {
    }
}