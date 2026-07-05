import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";
import { EthosModule } from "@api/ethos";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";

import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

import Workbench from "./components";
import { IWorkbenchOptions } from "./options";
import { IAlertService, AlertService } from "./services/alert";
import { IAreaService, IWorkbenchArea } from "./services/area";
import { ICacheService, CacheService } from "./services/cache";
import { IClientService, ClientService } from "./services/client";
import { IFormService, FormService } from "./services/form";
import { IModalService, ModalService } from "./services/modal";
import { INavigationRegistrationService, IWorkbenchRoute } from "./services/navigation";
import { IWorkbenchService, WorkbenchService } from "./services";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();
export interface IWorkbenchConfiguration {
    registerArea(area: IWorkbenchArea): void;
    registerRoute(route: IWorkbenchRoute): void;
}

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
        registration.register<ICacheService, CacheService>(ICacheService, CacheService);
        registration.register<IClientService, ClientService>(IClientService, ClientService);
        registration.register<IFormService, FormService>(IFormService, FormService);
        registration.register<IModalService, ModalService>(IModalService, ModalService);
        registration.register<IWorkbenchService, WorkbenchService>(IWorkbenchService, WorkbenchService);
    }

    async configure({ config, services, next }: IModuleConfigurator): Promise<void> {
        // allow other modules the ability to configure the workbench before attempting to render
        await next();

        const routerService = services.get<IReactRouterService>(IReactRouterService);

        // TODO: Pass props to workbench.
        const workbench = createElement(Workbench);
        const router = createElement(RouterProvider, { router: routerService.router }, workbench);
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        const app = createElement(StrictMode, undefined, servicesProvider);

        config.get<IReactConfiguration>(IReactConfiguration).render(app);
    }   
}