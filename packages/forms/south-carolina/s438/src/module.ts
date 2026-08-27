import { IReportViewerRegistrationService, ReportViewerModule } from "@forms/report-viewer";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import { IS438CitationOptions } from "./options";
import { IS438CitationService, S438CitationService } from "./services";

export const IS438CitationConfiguration = createConfig<IS438CitationConfiguration>();
export interface IS438CitationConfiguration {
}

/** Defines the s438 citation module. */
export class S438CitationModule implements IModule {
    readonly name = "s438-citation-form";
    readonly dependencies = [ReportViewerModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IS438CitationOptions>(IS438CitationOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IS438CitationService, S438CitationService>(IS438CitationService, S438CitationService);
    }

    async configure({ services }: IModuleConfigurator): Promise<void> {
        const registration = services.get<IReportViewerRegistrationService>(IReportViewerRegistrationService);
        registration.registerForm({
            name: "S438 Citation Form",
            description: "The south carolina S438 UTT citation form.",
            version: "1.0",
            route: {
                path: "/sc/s438",
                lazy: (() => import("./components/").then(module => ({ Component: module.S438CitationFormLoader })))
            }
        });
    }
}