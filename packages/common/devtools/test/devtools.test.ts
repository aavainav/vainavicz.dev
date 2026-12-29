import { act, createElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { IModuleStatusService, ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Devtools from "../src/components/devtools";
import { IModuleService, ModuleService } from "../src/services/module";

/** Draws the page at the address given, for an app of a loaded `workbench` and a `report` still loading, and answers the loader's record of them. */
function openDevtools(address: string): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("workbench", []);
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setLoading("report");

    const services = createServices(registration => {
        registration.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, moduleStatusService);
        registration.register<IModuleService, ModuleService>(IModuleService, ModuleService);
    });
    const router = createMemoryRouter([{ path: "/devtools/:name?", Component: Devtools }], { initialEntries: [address] });
    mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    return moduleStatusService;
}

/** What the footer says. */
function readCount(): string | null | undefined {
    return document.querySelector("#devtools-footer__count")?.textContent;
}

describe("Devtools", () => {
    it("counts the modules as they load", () => {
        const moduleStatusService = openDevtools("/devtools");
        expect(readCount()).toBe("1 of 2 modules loaded");

        act(() => moduleStatusService.setLoaded("report"));

        expect(readCount()).toBe("2 of 2 modules loaded");
        expect(document.querySelector("#devtools-footer .devtools--failed")).toBeNull();
    });

    it("counts one that didn't load, its ring in the error's colour", () => {
        const moduleStatusService = openDevtools("/devtools");

        act(() => moduleStatusService.setFailed("report", "import", new Error("offline")));

        expect(readCount()).toBe("1 of 2 modules loaded · 1 didn't load");
        expect(document.querySelector("#devtools-footer .devtools--failed")).not.toBeNull();
    });

    it("says so when no module has the name in the address, with the way back", () => {
        openDevtools("/devtools/nothing");
        expect(document.querySelector("#devtools-missing")?.textContent).toBe("There is no module named nothing. See all the modules");

        act(() => document.querySelector<HTMLAnchorElement>("#devtools-missing__home")!.click());

        expect(document.querySelector("#devtools-missing")).toBeNull();
    });

    it("opens a module's address while it is still loading", () => {
        openDevtools("/devtools/report");

        expect(document.querySelector("#devtools")).not.toBeNull();
        expect(document.querySelector("#devtools-missing")).toBeNull();
    });

    it("links its name to the main page", () => {
        openDevtools("/devtools/report");

        const brand = document.querySelector("#devtools-header__brand");

        expect(brand?.textContent).toBe("Shrub devtools");
        expect(brand?.getAttribute("href")).toBe("/devtools");
    });
});
