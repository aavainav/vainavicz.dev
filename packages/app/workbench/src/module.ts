import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";

import { ControlPanelModule } from "@app/control-panel";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import {
    IAreaService,
    INavigationRegistrationService,
    IPanelService,
    IServiceCatalogService,
    ISkyService,
    IStatusService,
    IStorageService,
    IThemeService,
    IWorkbenchArea,
    IWorkbenchRoute,
    AreaService,
    NavigationService,
    PanelService,
    ServiceCatalogService,
    SkyService,
    StatusService,
    StorageService,
    ThemeService
} from "./services";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();

/** Defines how other modules plug into the workbench. */
export interface IWorkbenchConfiguration {
    /** Registers an area: its entry in the explorer, and its route as a child of the workbench route (`/`). */
    registerArea: (area: IWorkbenchArea) => void;
    /** Registers a child route of the top level route whose id is `name`; the workbench route's id is `workbench`. */
    registerChildRoute: (name: string, route: IWorkbenchRoute) => void;
    /** Registers a top level route, drawn outside the workbench. */
    registerRoute: (route: IWorkbenchRoute) => void;
}

/** Defines the workbench module, which hosts and renders every area of the site. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [ControlPanelModule, ReactModule, ReactRouterModule];

    initialize({ config }: IModuleInitializer): void {
        config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerArea: area => services.get<IAreaService>(IAreaService).registerArea(area),
            registerChildRoute: (name, route) => services.get<INavigationRegistrationService>(INavigationRegistrationService).registerChildRoute(name, route),
            registerRoute: route => services.get<INavigationRegistrationService>(INavigationRegistrationService).registerRoute(route)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAreaService, AreaService>(IAreaService, AreaService);
        registration.register<INavigationRegistrationService, NavigationService>(INavigationRegistrationService, NavigationService);
        registration.register<IPanelService, PanelService>(IPanelService, PanelService);
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<ISkyService, SkyService>(ISkyService, SkyService);
        registration.register<IStatusService, StatusService>(IStatusService, StatusService);
        registration.register<IStorageService, StorageService>(IStorageService, StorageService);
        registration.register<IThemeService, ThemeService>(IThemeService, ThemeService);
    }

    async configure({ config, next, services }: IModuleConfigurator): Promise<void> {
        // the theme service draws the page in the visitor's theme as it is made, so it is made before anything renders
        services.get<IThemeService>(IThemeService);

        const registration = services.get<INavigationRegistrationService>(INavigationRegistrationService);
        registration.registerRoute({ id: "workbench", path: "/", lazy: () => import("./components/workbench").then(module => ({ Component: module.default })) });

        // a path no area answers still draws inside the workbench
        registration.registerChildRoute("workbench", { path: "*", lazy: () => import("./components/not-found").then(module => ({ Component: module.default })) });

        // every area registers its routes here, and react-router needs them all before the router is built
        await next();

        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.createRouter();

        // the services wrap the router, so a route's components can use them too
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        config.get<IReactConfiguration>(IReactConfiguration).render(createElement(StrictMode, undefined, servicesProvider));
    }
}
