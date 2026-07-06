import { createBrowserRouter, DataRouteObject } from "react-router";
import { createService, IModule, IServiceRegistration } from "@shrub/core";

// The only way I could get the types to not error was to get the Browser Router type this way.
export type BrowserRouterType = ReturnType<typeof createBrowserRouter>;

export const IReactRouterService = createService<IReactRouterService>("react-router-service");

export interface IReactRouterService {
    /** The router instance used for routing in the react app. */
    readonly router: BrowserRouterType;
    /** Adds the specified route to the router. */
    addRoute(route: DataRouteObject): void;
    /** The creation of the react router. */
    createRouter(): void;
}

export class ReactRouterModule implements IModule {
    private router?: BrowserRouterType;
    private routes?: Array<DataRouteObject> = [];
    
    readonly name = "react-router";

    configureServices(registration: IServiceRegistration): void {
        const self = this;
        registration.registerInstance(IReactRouterService, {
            get router(): BrowserRouterType {
                return self.router!;
            },
            addRoute: route => {
                if (this.routes) {
                    this.routes.push(route);
                }
            },
            createRouter: () => this.createRouter()
        });
    }

    private createRouter(): BrowserRouterType {
        if (this.routes && this.routes.length === 0) {
            throw new Error("The routes collection cannot be empty before calling createRouter().")
        }

        this.router = createBrowserRouter(this.routes!);
        return this.router!;
    }
}