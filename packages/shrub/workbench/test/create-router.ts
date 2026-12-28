import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { createServices } from "@common/testing";

/** A real router with the site's addresses and nothing drawn at them, at the address the browser is at. */
export function createRouter(): IReactRouterService {
    const services = createServices(registration => new ReactRouterModule().configureServices(registration));
    const routerService = services.get<IReactRouterService>(IReactRouterService);
    routerService.addRoute({ id: "workbench", path: "/", children: [{ path: "module/:name" }, { path: "*" }] });
    routerService.createRouter();
    return routerService;
}
