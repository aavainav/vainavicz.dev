import type { BaseRouteObject, LazyRouteFunction } from "react-router";
import { DataRouteObject, To } from "react-router-dom";
import { BrowserRouterType, IReactRouterService } from "@common/react-router";
import { createService, Singleton } from "@shrub/core";

export const INavigationService = createService<INavigationService>("workbench-navigation-service");
export const INavigationRegistrationService = createService<INavigationRegistrationService>("workbench-navigation-registration-service");

/** Defines the workbench navigation services used for routing. */
export interface INavigationService {
    navigateTo(link: string | IWorkbenchNavigationLink): void;
}

/** Defines the workbench navigation route registration. */
export interface INavigationRegistrationService {
    registerRoute(route: IWorkbenchRoute): void;
}

/** The route object that is used for registering routes with workbench. */
export interface IWorkbenchRoute {
    /** An id for the route. In react router the DataRouteObject requires a unique id. */
    readonly id: string;
    /** A route path. */
    readonly path: string;
    /** 
     * Lazily resolves the route definition when the route is first matched.
     * Should return route props like `Component`, `element`, `loader`, `errorElement`, etc.
     */
    readonly lazy: LazyRouteFunction<BaseRouteObject>;
}

export interface IWorkbenchNavigationLink {
    /** The navigate path name, beginning with `/`. */
    readonly path: string;
    /** The navigation fragment identifier, beginning with #. */
    readonly hash: string;
    /** Represents url query string arguments. */
    readonly query?: { [key: string]: string | string[] };
}

@Singleton
export class NavigationService implements INavigationService, INavigationRegistrationService {
    constructor(@IReactRouterService private readonly routerService: IReactRouterService) { }

    get router(): BrowserRouterType {
        return this.routerService.router;
    }

    get routes(): Array<DataRouteObject> {
        return this.routerService.routes;
    }

    navigateTo(link: string | IWorkbenchNavigationLink): void {
        this.router.navigate(typeof link === "string" ? link : this.asNavigationTo(link));
    }

    registerRoute(route: IWorkbenchRoute): void {
        this.routerService.routes.push({
            id: route.id ?? crypto.randomUUID(),
            path: route.path,
            lazy: route.lazy
        });
    }

    private asNavigationTo(link: IWorkbenchNavigationLink): To {
        return {
            pathname: link.path,
            hash: link.hash,
            search: undefined
        }
    }
}