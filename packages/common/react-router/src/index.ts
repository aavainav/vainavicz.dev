import { createBrowserRouter, DataRouteObject } from "react-router";
import { createConfig, createService, IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";

// The only way I could get the types to not error was to get the Browser Router type this way.
export type BrowserRouterType = ReturnType<typeof createBrowserRouter>;

export const IReactRouterService = createService<IReactRouterService>("react-router-service");
export const IReactRouterConfiguration = createConfig<IReactRouterConfiguration>();

/** Defines configuration for the react router module. */
export interface IReactRouterConfiguration {
    /** Adds the specified route to the router. */
    addRoute(route: DataRouteObject): void;
}

export interface IReactRouterService {
    /** The router instance used for routing in the react app. */
    readonly router: BrowserRouterType;
    /** Defines a collection of data route objects. */
    readonly routes: Array<DataRouteObject>;
}

/** 
 * Defines the module for routing in a react application. The workflow for registering routes will be:
 * 
 * 1. Create the router instance and initialize with routes or an empty array.
 * 2. Configure any module dependancies and register routes.
 * 3. Patch the routes to the router instance.
 * 
 * This way we can expose the router instance and programmatically navigate.
 */
export class ReactRouterModule implements IModule {
    private router?: BrowserRouterType;
    /** 
     * We will keep track of the routes, because `router.routes` is marked private and to not be used. 
     * This is a collection of the routes registered by any dependancy modules that wish to register a route.
     */
    private routes?: Array<DataRouteObject> = [];
    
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
            get router(): BrowserRouterType {
                return self.router!;
            },
            get routes(): Array<DataRouteObject> {
                return self.routes!;
            }
        });
    }

    async configure({ next }: IModuleConfigurator): Promise<void> {
        this.router = createBrowserRouter(this.routes ?? []);
        await next();
    }
}