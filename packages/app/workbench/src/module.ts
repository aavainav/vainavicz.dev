import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { IModule, IModuleConfigurator } from "@shrub/core";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { Workbench } from "./components/workbench";

/** Defines the workbench module: the shell, in the main bundle, so it draws before any module main.tsx lists has arrived. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [ReactModule, ReactRouterModule];

    configure({ config, services }: IModuleConfigurator): void {
        // the shell answers every address, so the router needs nothing from the modules and is built before any arrives
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.addRoute({ id: "workbench", path: "/*", Component: Workbench });
        routerService.createRouter();

        // the services wrap the router, so a route's components can use them too
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        config.get<IReactConfiguration>(IReactConfiguration).render(createElement(StrictMode, undefined, servicesProvider));
    }
}
