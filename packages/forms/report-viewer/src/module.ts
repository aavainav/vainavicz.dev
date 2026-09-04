import { ReactRouterModule } from "@common/react-router";
import { FormCatalogModule } from "@forms/catalog";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration, SingletonServiceFactory } from "@shrub/core";

import { IReportViewerOptions } from "./options";
import {
    IAlertService,
    IFormDataProvider,
    IFormDataSink,
    IModalService,
    INavigationRegistrationService,
    INavigationService,
    IReportViewerRegistrationService,
    IReportViewerRoute,
    IReportViewerService,
    AlertService,
    ModalService,
    NavigationService,
    ReportViewerService,
} from "./services";

export const IReportViewerConfiguration = createConfig<IReportViewerConfiguration>();
export interface IReportViewerConfiguration {
    /** Registers a route with the report viewer. */
    registerRoute: (name: string, route: IReportViewerRoute) => void;
    /** Registers the provider responsible for supplying report data to load, from whatever source(s) the host app defines. */
    registerDataProvider: (provider: IFormDataProvider) => void;
    /** Registers the sink responsible for persisting saved report data, to whatever destination the host app defines. */
    registerDataSink: (sink: IFormDataSink) => void;
}

/** Defines the report viewer module. This module handles displaying and interacting with reports. */
export class ReportViewerModule implements IModule {
    readonly name = "report-viewer";
    readonly dependencies = [
        ReactRouterModule,
        FormCatalogModule
    ];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IReportViewerOptions>(IReportViewerOptions);
        init.config(IReportViewerConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerRoute: (name, route) => services.get<INavigationRegistrationService>(INavigationRegistrationService).registerChildRoute(name, route),
            registerDataProvider: provider => services.get<IReportViewerRegistrationService>(IReportViewerRegistrationService).registerDataProvider(provider),
            registerDataSink: sink => services.get<IReportViewerRegistrationService>(IReportViewerRegistrationService).registerDataSink(sink),
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAlertService, AlertService>(IAlertService, AlertService);
        registration.register<IModalService, ModalService>(IModalService, ModalService);

        const navigationServiceFactory = new SingletonServiceFactory(NavigationService);
        registration.registerSingleton<INavigationService, NavigationService>(INavigationService, navigationServiceFactory);
        registration.registerSingleton<INavigationRegistrationService, NavigationService>(INavigationRegistrationService, navigationServiceFactory);

        const reportViewerServiceFactory = new SingletonServiceFactory(ReportViewerService);
        registration.registerSingleton<IReportViewerService, ReportViewerService>(IReportViewerService, reportViewerServiceFactory);
        registration.registerSingleton<IReportViewerRegistrationService, ReportViewerService>(IReportViewerRegistrationService, reportViewerServiceFactory);
    }

    async configure({ services, next }: IModuleConfigurator): Promise<void> {
        // We need to initialize the top level report viewer route so that the modules can register their child routes.
        // The route itself is just a layout that renders the matched child via <Outlet />: the generic, data-driven
        // ReportViewerLoader registered below as its index route, or a form-specific route registered by a form package.
        const registration = services.get<INavigationRegistrationService>(INavigationRegistrationService);
        registration.registerRoute({
            id: "report-viewer",
            path: "/",
            lazy: () => import("./components/").then(module => ({ Component: module.ReportViewerLayout })) });

        registration.registerChildRoute("report-viewer", { index: true, lazy: () => import("./components/").then(module => ({ Component: module.ReportViewerLoader })) });

        registration.registerRoute({ id: "not-found", path: "*", lazy: () => import("./components/").then(module => ({ Component: module.NotFound })) });

        // allow other modules the ability to configure the report viewer before the host renders.
        await next();
    }
}