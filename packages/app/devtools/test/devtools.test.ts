import { act, createElement } from "react";
import { RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IModuleStatusService, ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { IReactRouterService, ReactRouterModule } from "@common/react-router";
import { createServices, mount, waitFor } from "@common/testing";

import Devtools from "../src/components/devtools";
import { IModuleService, ModuleService } from "../src/services/module";

import { fakeResizeObserver } from "./fake-resize-observer";

/** Draws the page at the address given, for a site of a loaded `workbench` and a `report` still loading, and answers the loader's record of them. */
function openDevtools(address: string): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("workbench", []);
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setLoading("report");

    const services = createServices(registration => {
        registration.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, moduleStatusService);
        registration.register<IModuleService, ModuleService>(IModuleService, ModuleService);
        new ReactRouterModule().configureServices(registration);
    });
    window.history.pushState({}, "", address);
    const routerService = services.get<IReactRouterService>(IReactRouterService);
    routerService.addRoute({ id: "devtools", path: "/devtools/:name?", Component: Devtools });
    routerService.createRouter();
    const { router } = routerService;
    mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    return moduleStatusService;
}

/** Whether the map has a module's way lit. */
function isMapLit(): boolean {
    return document.querySelector(".devtools-module-map--lit") !== null;
}

/** Puts the top of everything on the page at the height given in the window, and answers the scrolls to an element that follow, which jsdom has none of. */
function placeTop(top: number): Element[] {
    const scrolled: Element[] = [];
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, top, 0, 0));
    Element.prototype.scrollIntoView = function (this: Element): void { scrolled.push(this); };
    return scrolled;
}

afterEach(() => {
    window.history.pushState({}, "", "/");
});

describe("Devtools", () => {
    it("shows the main page at its own address, and not at a module's", () => {
        openDevtools("/devtools/report");
        expect(document.querySelector("#devtools-list")).toBeNull();

        act(() => document.querySelector<HTMLAnchorElement>("#devtools-module__back")!.click());

        expect(document.querySelector("#devtools-list h1")?.textContent).toBe("Modules for workbench");
    });

    it("says so when no module has the name in the address, with the way back", () => {
        openDevtools("/devtools/nothing");
        expect(document.querySelector("#devtools-missing")?.textContent).toBe("There is no module named nothing. See all the modules");

        act(() => document.querySelector<HTMLAnchorElement>("#devtools-missing__home")!.click());

        expect(document.querySelector("#devtools-missing")).toBeNull();
    });

    it("shows a module's page at its address, and follows it as it loads", () => {
        const moduleStatusService = openDevtools("/devtools/report");
        expect(document.querySelector("#devtools-module h1")?.textContent).toBe("report");
        expect(document.querySelector("#devtools-module__status")?.textContent).toBe("Loading…");
        expect(document.querySelector("#devtools-missing")).toBeNull();

        act(() => moduleStatusService.setLoaded("report"));

        expect(document.querySelector("#devtools-module__status")?.textContent).toBe("Loaded");
    });

    it("opens a module from the page of one that needs it, at the top of its own", () => {
        const moduleStatusService = openDevtools("/devtools/report");
        act(() => moduleStatusService.setArrived("report", ["workbench"]));
        document.querySelector("#devtools-side")!.scrollTop = 200;

        act(() => document.querySelector<HTMLAnchorElement>("#devtools-module__needs a")!.click());

        expect(document.querySelector("#devtools-module h1")?.textContent).toBe("workbench");
        expect(document.querySelector("#devtools-side")?.scrollTop).toBe(0);
    });

    it("lights a module's way while the pointer or the focus is on its star", () => {
        fakeResizeObserver({ height: 980, width: 840 });
        openDevtools("/devtools");
        const star = document.querySelector<SVGAElement>("#devtools-map__report")!;
        expect(isMapLit()).toBe(false);

        // React hears of a pointer entering and leaving from the pointerover and pointerout it bubbles
        act(() => void star.dispatchEvent(new MouseEvent("pointerover", { bubbles: true })));
        expect(isMapLit()).toBe(true);
        act(() => void star.dispatchEvent(new MouseEvent("pointerout", { bubbles: true })));
        expect(isMapLit()).toBe(false);

        act(() => star.focus());
        expect(isMapLit()).toBe(true);
        act(() => star.blur());
        expect(isMapLit()).toBe(false);
    });

    it("lights a module's way from its row in the list, until its page opens", () => {
        fakeResizeObserver({ height: 980, width: 840 });
        openDevtools("/devtools");
        const row = document.querySelector<HTMLAnchorElement>("#devtools-list__module-report")!;

        act(() => void row.dispatchEvent(new MouseEvent("pointerover", { bubbles: true })));
        expect(isMapLit()).toBe(true);

        act(() => row.click());
        expect(document.querySelector("#devtools-list")).toBeNull();

        // the row went without the pointer leaving it, and nothing is pointed at on the way back
        act(() => document.querySelector<HTMLAnchorElement>("#devtools-module__back")!.click());
        expect(document.querySelector("#devtools-list")).not.toBeNull();
        expect(isMapLit()).toBe(false);
    });

    it("keeps the way to the open module lit", () => {
        fakeResizeObserver({ height: 980, width: 840 });
        openDevtools("/devtools/report");

        expect(isMapLit()).toBe(true);
    });

    it("draws the sky behind the map, hidden from a screen reader", () => {
        openDevtools("/devtools");

        const [sky, map] = document.querySelectorAll("#devtools-map > svg");

        expect(sky.classList).toContain("devtools-map-sky");
        expect(sky.getAttribute("aria-hidden")).toBe("true");
        expect(map.classList).toContain("devtools-module-map");
    });

    it("moves the window to the top of a page opened with it above the window, but not on the way back", async () => {
        openDevtools("/devtools");
        const scrolled = placeTop(-200);

        act(() => document.querySelector<HTMLAnchorElement>("#devtools-list__module-report")!.click());
        expect(scrolled.map(element => element.id)).toEqual(["devtools-side"]);

        window.history.back();
        await waitFor(() => document.querySelector("#devtools-list") !== null);
        expect(scrolled).toHaveLength(1);
    });

    it("leaves the window where it is when the top of the page opened is in sight", () => {
        openDevtools("/devtools");
        const scrolled = placeTop(80);

        act(() => document.querySelector<HTMLAnchorElement>("#devtools-list__module-report")!.click());

        expect(document.querySelector("#devtools-module")).not.toBeNull();
        expect(scrolled).toEqual([]);
    });
});
