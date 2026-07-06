import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { EthosModule } from "@api/ethos";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import { IWorkbenchOptions } from "./options";
import { IAlertService, AlertService } from "./services/alert";
import { IAreaService, IWorkbenchArea, AreaService } from "./services/area";
import { ICacheService, CacheService } from "./services/cache";
import { IClientService, ClientService } from "./services/client";
import { IFormService, FormService } from "./services/form";
import { IModalService, ModalService } from "./services/modal";
import { INavigationService, INavigationRegistrationService, IWorkbenchRoute, NavigationService } from "./services/navigation";
import { IWorkbenchService, WorkbenchService } from "./services";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();
export interface IWorkbenchConfiguration {
    registerArea(area: IWorkbenchArea): void;
    registerRoute(route: IWorkbenchRoute): void;
}

/** Defines the workbench module. This module hosts and renders all the areas of the support app. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [
        EthosModule,
        ReactModule,
        ReactRouterModule
    ];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IWorkbenchOptions>(IWorkbenchOptions);
        init.config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerArea: area => services.get(IAreaService).registerArea(area),
            registerRoute: route => services.get(INavigationRegistrationService).registerRoute(route)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAlertService, AlertService>(IAlertService, AlertService);
        registration.register<IAreaService, AreaService>(IAreaService, AreaService);
        registration.register<ICacheService, CacheService>(ICacheService, CacheService);
        registration.register<IClientService, ClientService>(IClientService, ClientService);
        registration.register<IFormService, FormService>(IFormService, FormService);
        registration.register<IModalService, ModalService>(IModalService, ModalService);
        registration.register<INavigationService, NavigationService>(INavigationService, NavigationService);
        registration.register<INavigationRegistrationService, NavigationService>(INavigationRegistrationService, NavigationService);
        registration.register<IWorkbenchService, WorkbenchService>(IWorkbenchService, WorkbenchService);
    }

    async configure({ config, services, next }: IModuleConfigurator): Promise<void> {
        // allow other modules the ability to configure the workbench before attempting to render.
        await next();

        // Register a catch all 
        const navigationService = services.get<INavigationRegistrationService>(INavigationRegistrationService);
        navigationService.registerRoute({ id: "workbench", path: "/", lazy: () => import("./components/workbench").then(m => ({ Component: m.default })) });
        navigationService.registerRoute({ id: "not-found", path: "*", lazy: () => import("./components/not-found").then(m => ({ Component: m.default })) });

        // We want to create the router instance after modules have had time to register their routes with the workbench.
        // This is because when initializing the react router, the router expects a non-empty array of routes, so we can't
        // just initialize a router object with an empty array of routes and then patch them. We will just gather all the routes first 
        // and then pass them into the router during creation.
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.createRouter();

        // Programmatically wrap the workbench app component with the following two elements:
        // 1. <ServicesContext.Provider> - This element allows for DI for the workbench. 
        // 2. <RouterProvider> - The router needs to wrap <Workbench> component, but also be a child of <ServicesContext.Provider>. It needs to be a child of 
        // <ServicesContext.Provider> so that services can be used with routing as well.
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        const app = createElement(StrictMode, undefined, servicesProvider);

        config.get<IReactConfiguration>(IReactConfiguration).render(app);
    }   
}