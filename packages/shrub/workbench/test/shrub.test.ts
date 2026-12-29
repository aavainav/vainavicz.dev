import { act, createElement } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { Shrub } from "../src/components/shrub";
import { ModuleService } from "../src/services/module";
import { NavigationService } from "../src/services/navigation";
import { IShrubService, ShrubService } from "../src/services/shrub";

import { createRouter } from "./create-router";
import { fakeCanvas } from "./fake-canvas";

/** Defines the shrub drawn for a test. */
interface IDrawnShrub {
    /** Where each module is, for a test to change. */
    readonly moduleStatusService: ModuleStatusService;
    /** The service growing it. */
    readonly shrubService: ShrubService;
}

/** Draws the shrub for a site listing `first`, for the interface, and `second`, for routing, both still loading. */
function drawShrub(): IDrawnShrub {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setLoading("first", "interface");
    moduleStatusService.setLoading("second", "routing");
    const shrubService = new ShrubService(new ModuleService(moduleStatusService), new NavigationService(createRouter()));
    const services = createServices(registration => registration.registerInstance<IShrubService, ShrubService>(IShrubService, shrubService));
    mount(createElement(ServicesContext.Provider, { value: services }, createElement(MemoryRouter, undefined, createElement(Shrub))));
    return { moduleStatusService, shrubService };
}

/** The names showing: those of the modules that are here, or have failed. */
function readNames(): (string | null)[] {
    return [...document.querySelectorAll(".shrub__link--arrived")].map(link => link.textContent);
}

describe("Shrub", () => {
    it("shows a module's name as soon as it loads, and not before", () => {
        const { run } = fakeCanvas();
        const { moduleStatusService } = drawShrub();

        run(30);
        expect(readNames()).toEqual([]);

        act(() => moduleStatusService.setLoaded("second"));
        expect(readNames()).toEqual(["second"]);
    });

    it("says which module didn't load", () => {
        fakeCanvas();
        const { moduleStatusService } = drawShrub();

        act(() => moduleStatusService.setFailed("first", "import", new Error("offline")));

        expect(readNames()).toEqual(["first didn't load"]);
    });

    it("links each name to its module's page", () => {
        fakeCanvas();
        drawShrub();

        expect([...document.querySelectorAll("#workbench-shrub a")].map(link => link.getAttribute("href"))).toEqual(["/module/first", "/module/second"]);
    });

    it("lights a branch while the keyboard is on its name", () => {
        fakeCanvas();
        const { shrubService } = drawShrub();
        const pointAt = vi.spyOn(shrubService, "pointAt");
        const link = document.querySelector<HTMLElement>("#workbench-shrub__second")!;

        act(() => link.focus());
        act(() => link.blur());

        expect(pointAt.mock.calls).toEqual([["second"], [undefined]]);
    });
});
