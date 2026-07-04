import { RouteObject } from "react-router";
import { createConfig, createService, IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";

export const IReactRouterService = createService<IReactRouterService>("react-router-service");
export const IReactRouterConfiguration = createConfig<IReactRouterConfiguration>();

/** Defines configuration for the react router module. */
export interface IReactRouterConfiguration {
    /** Adds the specified route to the router tree. */
    addRoute(route: RouteObject): void;
}

export interface IReactRouterService {
    /** A collection of routes used for the application. */
    readonly routes: Array<RouteObject>;
}

export class ReactRouterModule implements IModule {
    private routes: Array<RouteObject> = [];

    readonly name = "react-router";

    initialize({ config }: IModuleInitializer): void {
        config(IReactRouterConfiguration).register(({ services }) => ({
            addRoute: route => {
                const routerService = services.get<IReactRouterService>(IReactRouterService);
                routerService.routes.push(route);
            }
        }));
    }

    configureServices(registration: IServiceRegistration): void {
        const self = this;
        registration.registerInstance(IReactRouterService, { 
            get routes() {
                return self.routes!;
            }
        });
    }
}