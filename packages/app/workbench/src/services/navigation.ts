import type { BaseRouteObject, LazyRouteFunction } from "react-router";
import { createService, Singleton } from "@shrub/core";
import { IReactRouterService } from "@common/react-router";

export const INavigationRegistrationService = createService<INavigationRegistrationService>("workbench-navigation-registration-service");

/** Defines the service other modules register their routes through. */
export interface INavigationRegistrationService {
    /** Registers a child route of the top level route whose id is `name`. */
    registerChildRoute: (name: string, route: IWorkbenchRoute) => void;
    /** Registers a top level route; a route drawn inside the workbench is a child route instead. */
    registerRoute: (route: IWorkbenchRoute) => void;
}

/** Defines a route registered with the workbench; its component loads lazily. */
export interface IWorkbenchRoute {
    /** An id, which a top level route needs so its child routes can name it. */
    readonly id?: string;
    /** Whether this is the index route of its parent; a route needs this or a path. */
    readonly index?: boolean;
    /** The route's path; a route needs this or index. */
    readonly path?: string;

    /** Loads the route's component. */
    lazy: LazyRouteFunction<BaseRouteObject>;
}

/** Checks each route has an index or a path, and hands it to the router service. */
@Singleton
export class NavigationService implements INavigationRegistrationService {
    constructor(
        @IReactRouterService private readonly routerService: IReactRouterService) {
    }

    registerChildRoute(name: string, route: IWorkbenchRoute): void {
        this.routerService.addChildRoute(name, this.validate(route));
    }

    registerRoute(route: IWorkbenchRoute): void {
        this.routerService.addRoute(this.validate(route));
    }

    private validate(route: IWorkbenchRoute): IWorkbenchRoute {
        if (!route.index && !route.path) {
            throw new Error("A route needs an index or a path.");
        }

        return route;
    }
}
