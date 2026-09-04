import { FormCatalogModule, IFormCatalogConfiguration } from "@forms/catalog";
import { IReportViewerConfiguration, ReportViewerModule } from "@forms/report-viewer";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import { PublicContactOrWarningFormFactory } from "./form-factory";
import { IPublicContactOrWarningData, PublicContactOrWarningMapper } from "./mapping";
import { PublicContactOrWarningFormModel } from "./models/public-contact-or-warning-form";
import { PublicContactOrWarningFormSchema } from "./models/public-contact-or-warning-form-schema";
import { IPublicContactOrWarningOptions } from "./options";
import { IPublicContactOrWarningService, PublicContactOrWarningService } from "./services";

export const IPublicContactOrWarningConfiguration = createConfig<IPublicContactOrWarningConfiguration>();
export interface IPublicContactOrWarningConfiguration {
}

/** Defines the public contact/warning form module. */
export class PublicContactOrWarningModule implements IModule {
    readonly name = "public-contact-or-warning";
    readonly dependencies = [ReportViewerModule, FormCatalogModule];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IPublicContactOrWarningOptions>(IPublicContactOrWarningOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IPublicContactOrWarningService, PublicContactOrWarningService>(IPublicContactOrWarningService, PublicContactOrWarningService);
    }

    async configure({ config }: IModuleConfigurator): Promise<void> {
        const name = "SC Form 432 - Public Contact / Warning";
        const description = "South Carolina Form 432 (Rev. 06/2014) - Public Contact / Warning record, completed when a stop results in no citation and no arrest, per SC Code 56-5-6560(A).";
        const version = "1.0";

        const reportViewer = config.get<IReportViewerConfiguration>(IReportViewerConfiguration);
        reportViewer.registerRoute("report-viewer", { path: "sc/432", lazy: (() => import("./components").then(module => ({ Component: module.PublicContactOrWarningFormLoader }))) });

        new PublicContactOrWarningFormSchema();

        const mapper = new PublicContactOrWarningMapper();
        const catalog = config.get<IFormCatalogConfiguration>(IFormCatalogConfiguration);
        catalog.registerCatalogItem({
            name,
            description,
            version,
            ctor: PublicContactOrWarningFormModel,
            schema: PublicContactOrWarningFormSchema,
            formFactory: PublicContactOrWarningFormFactory,
            component: () => import("./components").then(module => module.PublicContactOrWarningForm),
            // the report data is an erased record, so it is asserted to this form's contract here; a host is
            // responsible for mapping its own data into that contract before handing it to the report viewer.
            extract: form => mapper.extract(form),
            populate: (form, data) => mapper.populate(form, data as IPublicContactOrWarningData)
        });
    }
}
