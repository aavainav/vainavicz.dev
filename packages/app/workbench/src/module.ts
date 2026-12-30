import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { Workbench } from "./components/workbench";
import { IApp } from "./models/app";
import { IAppService, AppService } from "./services/app";
import { IDrawingService, DrawingService } from "./services/drawing";
import { IDrawingLoaderService, DrawingLoaderService } from "./services/drawing-loader";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();

/** Defines how other modules plug into the workbench. */
export interface IWorkbenchConfiguration {
    /** Adds an app to the site. */
    registerApp: (app: IApp) => void;
}

/** Defines the workbench module: the shell, in the main bundle, so it draws before any module main.tsx lists has arrived. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [ReactModule, ReactRouterModule];

    initialize({ config }: IModuleInitializer): void {
        config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerApp: app => services.get<IAppService>(IAppService).registerApp(app)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAppService, AppService>(IAppService, AppService);
        registration.register<IDrawingService, DrawingService>(IDrawingService, DrawingService);
        registration.register<IDrawingLoaderService, DrawingLoaderService>(IDrawingLoaderService, DrawingLoaderService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        // the shell draws without waiting for the drawing, which shows once its chunk lands
        void services.get<IDrawingLoaderService>(IDrawingLoaderService).load();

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
