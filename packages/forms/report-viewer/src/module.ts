import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import { IReportViewerOptions } from "./options";
import { IReportViewerService, ReportViewerService } from "./services";

export const IReportViewerConfiguration = createConfig<IReportViewerConfiguration>();
export interface IReportViewerConfiguration {
}

/** Defines the report viewer module. This module handles displaying and interacting with reports. */
export class ReportViewerModule implements IModule {
    readonly name = "report-viewer";
    readonly dependencies = [];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IReportViewerOptions>(IReportViewerOptions);
        init.config(IReportViewerConfiguration).register(({ services }: IModuleConfigurator) => ({
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IReportViewerService, ReportViewerService>(IReportViewerService, ReportViewerService);
    }

    async configure({ config, options, services, next }: IModuleConfigurator): Promise<void> {
    }
}