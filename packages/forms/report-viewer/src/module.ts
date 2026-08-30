import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";

import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration, SingletonServiceFactory } from "@shrub/core";

import { IReportViewerOptions } from "./options";
import {
    IAlertService,
    IFormDataProvider,
    INavigationRegistrationService,
    INavigationService,
    IReportViewerRegistrationService,
    IReportViewerRoute,
    IReportViewerService,
    IRulesManagerFactory,
    AlertService,
    NavigationService,
    ReportViewerService,
    RulesManagerFactory,
} from "./services";

export const IReportViewerConfiguration = createConfig<IReportViewerConfiguration>();
export interface IReportViewerConfiguration {
    /** Registers a route with the report viewer. */
    registerRoute: (name: string, route: IReportViewerRoute) => void;
    /** Registers the provider responsible for supplying report data to load, from whatever source(s) the host app defines. */
    registerDataProvider: (provider: IFormDataProvider) => void;
}

/** Defines the report viewer module. This module handles displaying and interacting with reports. */
export class ReportViewerModule implements IModule {
    readonly name = "report-viewer";
    readonly dependencies = [
        ReactModule,
        ReactRouterModule
    ];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IReportViewerOptions>(IReportViewerOptions);
        init.config(IReportViewerConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerRoute: (name, route) => services.get<INavigationRegistrationService>(INavigationRegistrationService).registerChildRoute(name, route),
            registerDataProvider: provider => services.get<IReportViewerRegistrationService>(IReportViewerRegistrationService).registerDataProvider(provider),
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAlertService, AlertService>(IAlertService, AlertService);

        const navigationServiceFactory = new SingletonServiceFactory(NavigationService);
        registration.registerSingleton<INavigationService, NavigationService>(INavigationService, navigationServiceFactory);
        registration.registerSingleton<INavigationRegistrationService, NavigationService>(INavigationRegistrationService, navigationServiceFactory);

        const reportViewerServiceFactory = new SingletonServiceFactory(ReportViewerService);
        registration.registerSingleton<IReportViewerService, ReportViewerService>(IReportViewerService, reportViewerServiceFactory);
        registration.registerSingleton<IReportViewerRegistrationService, ReportViewerService>(IReportViewerRegistrationService, reportViewerServiceFactory);

        registration.registerSingleton<IRulesManagerFactory, RulesManagerFactory>(IRulesManagerFactory, new SingletonServiceFactory(RulesManagerFactory));
    }

    async configure({ config, services, next }: IModuleConfigurator): Promise<void> {
        const routerService = services.get<IReactRouterService>(IReactRouterService);

        // We need to initialize the top level report viewer route so that the modules can register their child routes.
        const registration = services.get<INavigationRegistrationService>(INavigationRegistrationService);
        registration.registerRoute({ 
            id: "report-viewer",
            path: "/",
            lazy: () => import("./components/").then(module => ({ Component: module.ReportViewerLoader })) });

        registration.registerRoute({ id: "not-found", path: "*", lazy: () => import("./components/").then(module => ({ Component: module.NotFound })) });

        // allow other modules the ability to configure the report viewer before attempting to render.
        await next();

        // We want to create the router instance after modules have had time to register their routes with the report viewer.
        // This is because when initializing the react router, the router expects a non-empty array of routes, so we can't
        // just initialize a router object with an empty array and then patch them. We will just gather all the routes first 
        // and then set them during creation.
        routerService.createRouter();

        // Programmatically wrap the report viewer app component with the following two elements:
        // 1. <ServicesContext.Provider> - This context allows for the services to be injected into the report viewer. 
        // 2. <RouterProvider> - The router needs to wrap <report viewer> component, but also be a child of <ServicesContext.Provider>. It needs to be a child of 
        // <ServicesContext.Provider> so that services can be used with routing as well.
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        const app = createElement(StrictMode, undefined, servicesProvider);

        config.get<IReactConfiguration>(IReactConfiguration).render(app);
    }
}