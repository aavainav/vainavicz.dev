import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { AppPage } from "./components/app-page";
import { FrontPage } from "./components/front-page";
import { Workbench } from "./components/workbench";
import { IApp } from "./models/app";
import { IAppService, AppService } from "./services/app";
import { IDrawingService, DrawingService } from "./services/drawing";
import { IDrawingPickerService, DrawingPickerService } from "./services/drawing-picker";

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
        registration.register<IDrawingPickerService, DrawingPickerService>(IDrawingPickerService, DrawingPickerService);
    }

    async configure({ config, next, services }: IModuleConfigurator): Promise<void> {
        const drawingPickerService = services.get<IDrawingPickerService>(IDrawingPickerService);
        drawingPickerService.registerDrawing({ id: "atom", name: "Atom", theme: "Science", load: () => import("./drawings/atom").then(({ createAtom }) => createAtom()) });
        drawingPickerService.registerDrawing({ id: "chord", name: "One chord", theme: "Music", load: () => import("./drawings/chord").then(({ createChord }) => createChord()) });
        drawingPickerService.registerDrawing({ id: "electric-globe", name: "Electric globe", theme: "Space", load: () => import("./drawings/electric-globe").then(({ createElectricGlobe }) => createElectricGlobe()) });
        drawingPickerService.registerDrawing({ id: "jupiter", name: "Jupiter", theme: "Planets", load: () => import("./drawings/jupiter").then(({ createJupiter }) => createJupiter()) });
        drawingPickerService.registerDrawing({ id: "saturn", name: "Saturn", theme: "Planets", load: () => import("./drawings/saturn").then(({ createSaturn }) => createSaturn()) });
        drawingPickerService.registerDrawing({ id: "size-line-up", name: "Size line-up", theme: "Space", load: () => import("./drawings/size-line-up").then(({ createSizeLineUp }) => createSizeLineUp()) });
        drawingPickerService.registerDrawing({ id: "solar-system", name: "Solar system", theme: "Space", load: () => import("./drawings/solar-system").then(({ createSolarSystem }) => createSolarSystem()) });
        drawingPickerService.registerDrawing({ id: "windows", name: "Windows", theme: "Technology", load: () => import("./drawings/windows").then(({ createWindows }) => createWindows()) });

        // the shell draws without waiting for the drawing, which shows once its chunk lands
        void drawingPickerService.pick();

        // every address is the shell's own, an app's page being one route for them all, so the router needs nothing from the
        // modules main.tsx lists, and is built before any arrives
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.addRoute({
            // no path of its own, or it would answer `/` alone, with no page in it
            id: "workbench",
            Component: Workbench,
            children: [
                { path: "app/:id", Component: AppPage },
                // the front page at any other address too, as the site has no not-found page
                { path: "*", Component: FrontPage }
            ]
        });

        // the devtools, in the main bundle too, add their page to the shell's route before the router is built from it
        await next();
        routerService.createRouter();

        // the services wrap the router, so a route's components can use them too
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        config.get<IReactConfiguration>(IReactConfiguration).render(createElement(StrictMode, undefined, servicesProvider));
    }
}
