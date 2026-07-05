import { DataRouteObject } from "react-router";
import { createConfig, createService, IModule, IModuleInitializer, IServiceRegistration } from "@shrub/core";

export const IReactRouterService = createService<IReactRouterService>("react-router-service");
export const IReactRouterConfiguration = createConfig<IReactRouterConfiguration>();

/** Defines configuration for the react router module. */
export interface IReactRouterConfiguration {
    /** Adds the specified route to the router. */
    addRoute(route: DataRouteObject): void;
}

export interface IReactRouterService {
    /** Defines a collection of data route objects. */
    readonly routes: Array<DataRouteObject>;
}

export class ReactRouterModule implements IModule {
    private readonly routes?: Array<DataRouteObject> = [];

    readonly name = "react-router";

    initialize({ config }: IModuleInitializer): void {
        config(IReactRouterConfiguration).register(() => ({
            addRoute: route => {
                if (this.routes) {
                    this.routes.push(route);
                }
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