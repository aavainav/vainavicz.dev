import { act, createElement } from "react";
import { Outlet, RouterProvider } from "react-router";
import { IModule, IModuleConfigurator, IServiceCollection } from "@shrub/core";
import { afterEach, describe, expect, it } from "vitest";
import { ModuleLoader } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { mount, waitFor } from "@common/testing";

import { DevtoolsModule } from "../src";
import { IModuleService } from "../src/services/module";

/** The site's workbench: its shell answers every address, and it creates the router once the modules after it have configured. */
class TestWorkbenchModule implements IModule {
    readonly name = "workbench";
    readonly dependencies = [ReactRouterModule];

    async configure({ next, services }: IModuleConfigurator): Promise<void> {
        const routerService = services.get<IReactRouterService>(IReactRouterService);
        routerService.addRoute({ id: "workbench", element: createElement("main", undefined, createElement(Outlet)), children: [{ path: "*", element: "The site's own page" }] });
        await next();
        routerService.createRouter();
    }
}

/** Opens a site that lists the devtools after its workbench, at the address given, and answers its services. */
async function openApp(address: string): Promise<IServiceCollection> {
    window.history.pushState({}, "", address);
    const services = await new ModuleLoader().load({ bootstrappers: [], modules: [TestWorkbenchModule, DevtoolsModule] });
    const { router } = services.get<IReactRouterService>(IReactRouterService);
    mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    return services;
}

afterEach(() => {
    window.history.pushState({}, "", "/");
});

describe("DevtoolsModule", () => {
    it.each(["/devtools", "/devtools/workbench"])("opens its page at %s, in the shell", async address => {
        await openApp(address);

        await waitFor(() => document.querySelector("#devtools") !== null);

        expect(document.querySelector("main > #devtools")).not.toBeNull();
        expect(document.querySelector("#devtools-missing")).toBeNull();
    });

    it("goes back from a module's page to the main page with the browser's back button", async () => {
        await openApp("/devtools");
        await waitFor(() => document.querySelector("#devtools-list") !== null);
        act(() => document.querySelector<HTMLAnchorElement>("#devtools-list__module-devtools")!.click());
        await waitFor(() => document.querySelector("#devtools-module") !== null);

        window.history.back();

        await waitFor(() => document.querySelector("#devtools-list") !== null);
        expect(window.location.pathname).toBe("/devtools");
        expect(document.querySelector("#devtools-module")).toBeNull();
    });

    it("leaves every other address to the workbench", async () => {
        await openApp("/projects");

        expect(document.querySelector("#devtools")).toBeNull();
        expect(document.body.textContent).toBe("The site's own page");
    });

    it("lists itself among the site's modules, plugged into the workbench", async () => {
        const services = await openApp("/");

        const modules = services.get<IModuleService>(IModuleService).modules.value;

        expect(modules.map(({ host, name, status }) => [name, status, host])).toEqual([
            ["react-router", "loaded", "workbench"],
            ["workbench", "loaded", undefined],
            ["devtools", "loaded", "workbench"]
        ]);
    });
});
