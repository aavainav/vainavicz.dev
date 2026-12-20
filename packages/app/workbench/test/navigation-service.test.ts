import { describe, expect, it } from "vitest";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { createServices } from "@common/testing";

import { NavigationService } from "../src/services";

const lazy = async () => ({});

/** A navigation service over a real router service, as the react-router module registers it. */
function createNavigation(): { navigationService: NavigationService; routerService: IReactRouterService } {
    const routerService = createServices(registration => new ReactRouterModule().configureServices(registration)).get<IReactRouterService>(IReactRouterService);
    return { navigationService: new NavigationService(routerService), routerService };
}

describe("NavigationService", () => {
    it("adds routes, and child routes under the route they name, to the router", () => {
        const { navigationService, routerService } = createNavigation();

        navigationService.registerRoute({ id: "workbench", path: "/", lazy });
        navigationService.registerChildRoute("workbench", { path: "project/:id", lazy });
        routerService.createRouter();

        expect(routerService.router.routes[0].children?.map(route => route.path)).toEqual(["project/:id"]);
    });

    it("rejects a route with neither an index nor a path", () => {
        const { navigationService } = createNavigation();

        expect(() => navigationService.registerRoute({ id: "nowhere", lazy })).toThrow("A route needs an index or a path.");
    });
});
