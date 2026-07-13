import type { BaseRouteObject, LazyRouteFunction } from "react-router";
import { Location, To } from "react-router";
import { BrowserRouterType, IReactRouterService } from "@common/react-router";
import { createService, Singleton } from "@shrub/core";

export const INavigationService = createService<INavigationService>("workbench-navigation-service");
export const INavigationRegistrationService = createService<INavigationRegistrationService>("workbench-navigation-registration-service");

/** Defines the workbench navigation services used for routing. */
export interface INavigationService {
    /** Gets the current route location for the workbench. */
    readonly currentRoute: IWorkbenchRouteLocation;
    /** Gets the current instance of the route for the workbench. */
    readonly router: BrowserRouterType;
    /** Programmatically navigate to the desired path. */
    navigateTo(link: string | IWorkbenchNavigationLink): void;
}

/** Defines the workbench navigation route registration. */
export interface INavigationRegistrationService {
    /** Registers a route with the react module. This is mainly used for top level routes. If a route is a child, use `registerChildRoute()`. */
    registerRoute(route: IWorkbenchRoute): void;
    /** Registers a child route for the provided name. The name should match the id for the top level route. */
    registerChildRoute(name: string, route: IWorkbenchRoute): void;
}

/** The route object that is used for registering routes with workbench. */
export interface IWorkbenchRoute {
    /** An optional id for the route. */
    readonly id?: string;
    /** A route path. */
    readonly path?: string;
    /** Whether this is an index route. */
    readonly index?: boolean;
    /** 
     * A function that returns a promise that resolves to the route object.
     * Used for code-splitting routes.
     */
    readonly lazy: LazyRouteFunction<BaseRouteObject>;
}

/** The route object that is the current route location of the workbench. */
export interface IWorkbenchRouteLocation {
    /** A route path. */
    readonly path: string;
}

export interface IWorkbenchNavigationLink {
    /** The navigate path name, beginning with `/`. */
    readonly path: string;
    /** The navigation fragment identifier, beginning with #. */
    readonly hash?: string;
    /** Represents url query string arguments. */
    readonly query?: { [key: string]: string | string[] };
}

@Singleton
export class NavigationService implements INavigationService, INavigationRegistrationService {
    constructor(
        @IReactRouterService private readonly routerService: IReactRouterService) {

    }

    get currentRoute(): IWorkbenchRouteLocation {
        return this.asWorkbenchRouteLocation(this.routerService.router.state.location);
    }

    get router(): BrowserRouterType {
        return this.routerService.router;
    }

    navigateTo(link: string | IWorkbenchNavigationLink): void {
        this.router.navigate(typeof link === "string" ? link : this.asNavigationTo(link));
    }

    registerRoute(route: IWorkbenchRoute): void {
        this.validateRoute(route);

        this.routerService.addRoute(route);
    }

    registerChildRoute(name: string, route: IWorkbenchRoute): void {
        this.validateRoute(route);

        this.routerService.addChildRoute(name, route);
    }

    private asNavigationTo(link: IWorkbenchNavigationLink): To {
        return {
            pathname: link.path,
            hash: link.hash,
            search: undefined
        }
    }

    private asWorkbenchRouteLocation(location: Location<any>): IWorkbenchRouteLocation {
        return {
            path: location.pathname
        };
    }

    private validateRoute(route: IWorkbenchRoute): void {
        // These properties need to be optional but we need at least one to be populated for the route to work properly.
        if (!route.index && !route.path) {
            throw new Error("A route index or path is required for registering a route.");
        }
    }
}