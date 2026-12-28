import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { Home } from "./components/home";
import { ModulePage } from "./components/module-page";
import { NotFound } from "./components/not-found";
import { Workbench } from "./components/workbench";
import { IModulePage } from "./models/module-page";
import { IModuleService, ModuleService } from "./services/module";
import { INavigationService, NavigationService } from "./services/navigation";
import { IShrubService, ShrubService } from "./services/shrub";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();

/** Defines how other modules plug into the workbench. */
export interface IWorkbenchConfiguration {
    /** Registers what the page of the module named shows, once the module has loaded. */
    registerPage: (name: string, page: IModulePage) => void;
}

/** Defines the workbench module: the shell, in the main bundle, so it draws before any module main.tsx lists has arrived. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [ReactModule, ReactRouterModule];

    initialize({ config }: IModuleInitializer): void {
        config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerPage: (name, page) => services.get<IModuleService>(IModuleService).registerPage(name, page)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IModuleService, ModuleService>(IModuleService, ModuleService);
        registration.register<INavigationService, NavigationService>(INavigationService, NavigationService);
        registration.register<IShrubService, ShrubService>(IShrubService, ShrubService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        // every address is the shell's own, a module's page being one route for them all, so the router needs nothing from
        // the modules, and an address opens before its module has arrived
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.addRoute({
            id: "workbench",
            path: "/",
            Component: Workbench,
            children: [
                { index: true, Component: Home },
                { path: "module/:name", Component: ModulePage },
                { path: "*", Component: NotFound }
            ]
        });
        routerService.createRouter();

        // the services wrap the router, so a route's components can use them too
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        config.get<IReactConfiguration>(IReactConfiguration).render(createElement(StrictMode, undefined, servicesProvider));
    }
}
