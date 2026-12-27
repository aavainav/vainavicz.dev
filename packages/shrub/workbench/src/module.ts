import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { IModule, IModuleConfigurator } from "@shrub/core";
import { IReactConfiguration, ReactModule } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { Workbench } from "./components/workbench";

/** Defines the workbench module: the shell, in the main bundle, so it draws before any module main.tsx lists has arrived. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [ReactModule, ReactRouterModule];

    configure({ config, services }: IModuleConfigurator): void {
        // one route, the shell at every path, so the router needs nothing from the modules
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.addRoute({ id: "workbench", path: "/*", Component: Workbench });
        routerService.createRouter();

        const router = createElement(RouterProvider, { router: routerService.router });
        config.get<IReactConfiguration>(IReactConfiguration).render(createElement(StrictMode, undefined, router));
    }
}
