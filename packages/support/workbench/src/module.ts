import { createElement, StrictMode } from "react";
import { RouterProvider } from "react-router";

import { IClientType, ClientFactory } from "@api/core";
import { EthosModule } from "@api/ethos";
import { ScuttiesModule } from "@api/scutties";
import { IReactConfiguration, ReactModule, ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { createConfig, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration, SingletonServiceFactory } from "@shrub/core";

import { configureGateways } from "./gateways";
import { IWorkbenchOptions } from "./options";

import { 
    IAlertService,
    IAreaService,
    IAuthenticationService,
    IAuthorizationService,
    ICacheService,
    IClientService,
    IEthosClientService, 
    IFormService, 
    IModalService, 
    INavigationRegistrationService, 
    INavigationService, 
    IScionClientService, 
    IScuttiesClientService,
    ISessionManager, 
    ISessionService,
    IToastService, 
    IWorkbenchArea,
    IWorkbenchRoute,
    AlertService,
    AreaService,
    AuthenticationService,
    AuthorizationService,
    CacheService,
    ClientService,
    EthosClientService,
    FormService,
    ModalService,
    NavigationService,
    ScionClientService,
    ScuttiesClientService,
    SessionManager,
    SessionService,
    ToastService
} from "./services";
import { loadWorkbench } from "./components/workbench-loader";

export const IWorkbenchConfiguration = createConfig<IWorkbenchConfiguration>();
export interface IWorkbenchConfiguration {
    /** 
     * Registers an area as a child route of the workbench, and any child routes of the area being registered. 
     * For example, the `report` module would be an area registered as a child route under the `workbench` module.
     * The `workbench` is a top level route registered to `/` and the `report` module would be a child route registered
     * to `/report` and then any route with props `/report/:id`.
     */
    registerArea: (area: IWorkbenchArea) => void;
    /** Registers a top level route, along with any nested routes set with the top level route. */
    registerRoute: (route: IWorkbenchRoute) => void;
    /**
     * Registers a child route for the specified parent route. The name is the id of the parent route. 
     * For example, the `workbench` route is registered with the id of `id: "workbench"`. Then when registering a child route you would pass in `workbench` as the name.
     */
    registerChildRoute: (name: string, route: IWorkbenchRoute) => void;
    /** Registers a client type and factory. */
    useClient: <TClient>(clientType: IClientType<TClient>, factory: ClientFactory<TClient>) => void;
}

/** Defines the workbench module. This module hosts and renders all the areas of the support app. */
export class WorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [
        EthosModule,
        ReactModule,
        ReactRouterModule,
        ScuttiesModule
    ];

    initialize(init: IModuleInitializer): void {
        init.settings.bindToOptions<IWorkbenchOptions>(IWorkbenchOptions);
        init.config(IWorkbenchConfiguration).register(({ services }: IModuleConfigurator) => ({
            registerArea: area => services.get<IAreaService>(IAreaService).registerArea(area),
            registerRoute: route => services.get<INavigationRegistrationService>(INavigationRegistrationService).registerRoute(route),
            registerChildRoute: (name, route) => services.get<INavigationRegistrationService>(INavigationRegistrationService).registerChildRoute(name, route),
            useClient: (clientType, factory) => clientType.configure({ factory })
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAlertService, AlertService>(IAlertService, AlertService);
        registration.register<IAreaService, AreaService>(IAreaService, AreaService);
        registration.register<IAuthenticationService, AuthenticationService>(IAuthenticationService, AuthenticationService);
        registration.register<IAuthorizationService, AuthorizationService>(IAuthorizationService, AuthorizationService);
        registration.register<ICacheService, CacheService>(ICacheService, CacheService);
        registration.register<IClientService, ClientService>(IClientService, ClientService);
        registration.register<IEthosClientService, EthosClientService>(IEthosClientService, EthosClientService);
        registration.register<IFormService, FormService>(IFormService, FormService);
        registration.register<IModalService, ModalService>(IModalService, ModalService);
        const navigationServiceFactory = new SingletonServiceFactory(NavigationService);
        registration.registerSingleton<INavigationService, NavigationService>(INavigationService, navigationServiceFactory);
        registration.registerSingleton<INavigationRegistrationService, NavigationService>(INavigationRegistrationService, navigationServiceFactory);
        registration.register<IScionClientService, ScionClientService>(IScionClientService, ScionClientService);
        registration.register<IScuttiesClientService, ScuttiesClientService>(IScuttiesClientService, ScuttiesClientService);
        registration.register<ISessionService, SessionService>(ISessionService, SessionService);
        registration.register<IToastService, ToastService>(IToastService, ToastService);

        // the bootstrapper is expected to register an instance of the session manager
        registration.tryRegister<ISessionManager, SessionManager>(ISessionManager, SessionManager);
    }

    async configure({ config, options, services, next }: IModuleConfigurator): Promise<void> {
        const routerService = services.get<IReactRouterService>(IReactRouterService);

        // We need to initialize the top level workbench route so that the modules can register their child routes.
        const registration = services.get<INavigationRegistrationService>(INavigationRegistrationService);
        registration.registerRoute({ 
            id: "workbench",
            path: "/", 
            loader: () => loadWorkbench(services.get<ISessionManager>(ISessionManager)),
            lazy: () => import("./components/workbench").then(module => ({ Component: module.default })) });

        registration.registerRoute({ id: "not-found", path: "*", lazy: () => import("./components/not-found").then(module => ({ Component: module.default })) });

        // allow other modules the ability to configure the workbench before attempting to render.
        await next();

        // Configure any gateways (request clients) for the workbench.
        configureGateways(config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration), services, options.get<IWorkbenchOptions>(IWorkbenchOptions));

        // We want to create the router instance after modules have had time to register their routes with the workbench.
        // This is because when initializing the react router, the router expects a non-empty array of routes, so we can't
        // just initialize a router object with an empty array and then patch them. We will just gather all the routes first 
        // and then set them during creation.
        routerService.createRouter();

        // Programmatically wrap the workbench app component with the following two elements:
        // 1. <ServicesContext.Provider> - This context allows for the services to be injected into the workbench. 
        // 2. <RouterProvider> - The router needs to wrap <Workbench> component, but also be a child of <ServicesContext.Provider>. It needs to be a child of 
        // <ServicesContext.Provider> so that services can be used with routing as well.
        const router = createElement(RouterProvider, { router: routerService.router });
        const servicesProvider = createElement(ServicesContext.Provider, { value: services }, router);
        const app = createElement(StrictMode, undefined, servicesProvider);

        config.get<IReactConfiguration>(IReactConfiguration).render(app);
    }
}