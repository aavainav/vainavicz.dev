import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IDevtoolsConfiguration, DevtoolsModule } from "@app/devtools";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import {
    IAreaService,
    ISkyService,
    IStorageService,
    IThemeService,
    IWorkbenchArea,
    IWorkbenchMenuItem,
    AreaService,
    SkyService,
    StorageService,
    Theme,
    ThemeService
} from "./services";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();

/** Defines how other modules plug into the workbench. */
export interface IWorkbenchConfiguration {
    /** Registers an area: its section of the explorer, and its route, drawn in the editor. An area can register at any time; the workbench draws it from then on. */
    registerArea: (area: IWorkbenchArea) => void;
    /** Replaces the links in an area's section of the explorer, as what it lists changes (the workspace's manifest, as projects register). */
    setMenuItems: (name: string, items: IWorkbenchMenuItem[]) => void;
}

/** Defines the workbench module, which hosts and renders every area of the site, with the devtools' dock along the bottom. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [DevtoolsModule, ReactModule, ReactRouterModule];

    initialize({ config }: IModuleInitializer): void {
        config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerArea: area => services.get<IAreaService>(IAreaService).registerArea(area),
            setMenuItems: (name, items) => services.get<IAreaService>(IAreaService).setMenuItems(name, items)
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAreaService, AreaService>(IAreaService, AreaService);
        registration.register<ISkyService, SkyService>(ISkyService, SkyService);
        registration.register<IStorageService, StorageService>(IStorageService, StorageService);
        registration.register<IThemeService, ThemeService>(IThemeService, ThemeService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        // the theme service draws the page in the visitor's theme as it is made, so it is made before anything renders
        services.get<IThemeService>(IThemeService);

        // the workbench registers its own services' events with the devtools, as every module does
        const devtools = config.get<IDevtoolsConfiguration>(IDevtoolsConfiguration);
        devtools.registerEvent<IAreaService, IWorkbenchArea[]>(IAreaService, areaService => areaService.onChanged, areas => areas.map(area => area.name).join(", "));
        devtools.registerEvent<IThemeService, Theme>(IThemeService, themeService => themeService.onChanged, theme => theme);

        // one route, the workbench at every path, which draws each area's route in its editor as the area registers;
        // so the router needs nothing from the areas, and is built before any has registered
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.addRoute({ id: "workbench", path: "/*", lazy: () => import("./components/workbench").then(module => ({ Component: module.default })) });
        routerService.createRouter();

        // the services wrap the router, so a route's components can use them too; react draws it once every module has configured
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        config.get<IReactConfiguration>(IReactConfiguration).render(createElement(StrictMode, undefined, servicesProvider));
    }
}
