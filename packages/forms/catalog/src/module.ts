import { IModule, IServiceRegistration } from "@shrub/core";

import { FormCatalogService, IFormCatalogRegistrationService, IFormCatalogService } from "./services";

/** Defines the form catalog module. This module manages the registry of forms available for data-driven rendering. */
export class FormCatalogModule implements IModule {
    readonly name = "form-catalog";

    configureServices(registration: IServiceRegistration): void {
        registration.register<IFormCatalogService, FormCatalogService>(IFormCatalogService, FormCatalogService);
        registration.register<IFormCatalogRegistrationService, FormCatalogService>(IFormCatalogRegistrationService, FormCatalogService);
    }
}
