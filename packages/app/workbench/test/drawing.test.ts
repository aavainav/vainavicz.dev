import { act, createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount, IMounted } from "@common/testing";

import { IAppService, AppService } from "../src";
import { Drawing } from "../src/components/drawing";
import { createJupiterParts } from "../src/drawings/jupiter";
import { IDrawingService, DrawingService } from "../src/services/drawing";

/** Makes the service over a loader's record of an app for each count given, which needs that many modules: `module-0`, `module-1` and on. */
function createAppService(...counts: number[]): AppService {
    const moduleStatusService = new ModuleStatusService();
    const names = Array.from({ length: Math.max(0, ...counts) }, (_, index) => `module-${index}`);
    names.forEach(name => moduleStatusService.setArrived(name, []));
    counts.forEach(count => moduleStatusService.setArrived(`app-${count}`, names.slice(0, count)));

    const appService = new AppService(moduleStatusService);
    counts.forEach(count => appService.registerApp({ id: `app-${count}`, title: `App ${count}` }));
    return appService;
}

/** Draws the drawing on the service given. */
function mountOn(appService: AppService): IMounted {
    const services = createServices(registration => {
        registration.registerInstance(IAppService, appService);
        registration.register<IDrawingService, DrawingService>(IDrawingService, DrawingService);
    });
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(Drawing)));
}

/** Draws the drawing on the service given, and answers what it is drawn in. */
function mountDrawing(appService: AppService): HTMLElement {
    return mountOn(appService).container;
}

/** How many of a drawing's parts have started to draw themselves in. */
function countStarted(container: HTMLElement): number {
    return [...container.querySelectorAll<SVGElement>(".drawing__part")].filter(({ style }) => style.visibility !== "hidden").length;
}

/** The text of every element a selector finds. */
function toTexts(container: HTMLElement, selector: string): (string | null)[] {
    return [...container.querySelectorAll(selector)].map(element => element.textContent);
}

describe("Drawing", () => {
    afterEach(() => vi.useRealTimers());

    it("draws a part in its colour, with all its lines, for every module the app needs", () => {
        for (const count of [3, 9, 12]) {
            const parts = [...mountDrawing(createAppService(count)).querySelectorAll(".drawing__part")];

            // the colours repeat after ten
            expect(parts.map(part => part.getAttribute("class"))).toEqual(Array.from({ length: count }, (_, index) => `drawing__part drawing__part--${index % 10}`));
            expect(parts.map(part => part.querySelectorAll("path").length)).toEqual(createJupiterParts(count).map(({ lines }) => lines.length));
        }
    });

    it("names every module, growing away from the drawing", () => {
        for (const count of [3, 9]) {
            const names = [...mountDrawing(createAppService(count)).querySelectorAll(".drawing__name")];

            expect(names.map(name => name.textContent)).toEqual(Array.from({ length: count }, (_, index) => `+ module-${index}`));
            expect(names.map(name => name.getAttribute("text-anchor"))).toEqual(createJupiterParts(count).map(({ label }) => label.side < 0 ? "end" : "start"));
        }
    });

    it("shows Shrub and the app's name, and says what is drawn", () => {
        const container = mountDrawing(createAppService(2));

        expect(toTexts(container, "#workbench-drawing__core text")).toEqual(["Shrub", "The core"]);
        expect(toTexts(container, "#workbench-drawing__app text")).toEqual(["App 2", "Built on Shrub"]);
        expect(container.querySelector("[role=img]")?.getAttribute("aria-label")).toBe("App 2, built on Shrub with module-0, module-1");
    });

    it("shows only Shrub and the app's name for an app that needs no modules", () => {
        const container = mountDrawing(createAppService(0));

        expect(toTexts(container, "text")).toEqual(["Shrub", "The core", "App 0", "Built on Shrub"]);
        expect(container.querySelector(".drawing__part")).toBeNull();
        expect(container.querySelector("[role=img]")?.getAttribute("aria-label")).toBe("App 0, built on Shrub");
    });

    it("shows only Shrub before any app has registered, then the first one", async () => {
        const appService = createAppService();
        const container = mountDrawing(appService);
        expect(toTexts(container, "text")).toEqual(["Shrub", "The core"]);

        await act(async () => appService.registerApp({ id: "late", title: "Late" }));

        expect(toTexts(container, "#workbench-drawing__app text")).toEqual(["Late", "Built on Shrub"]);
    });

    it("draws the sky first, then the scenery, then the parts and Shrub", () => {
        const layers = [...mountDrawing(createAppService(1)).querySelectorAll("svg > g[class]")];

        expect(layers.map(layer => layer.getAttribute("class"))).toEqual(["drawing__sky", "drawing__scenery", "drawing__part drawing__part--0", "drawing__halo", "drawing__core", "drawing__app"]);
        expect(layers.map(layer => layer.querySelectorAll(".drawing__stars").length > 0)).toEqual([true, false, false, false, false, false]);
    });

    it("draws the parts of another app when it is chosen, and keeps what is behind them", () => {
        const appService = createAppService(3, 9);
        const container = mountDrawing(appService);
        const [sky, scenery] = container.querySelectorAll(".drawing__sky, .drawing__scenery");
        expect(container.querySelectorAll(".drawing__part")).toHaveLength(3);

        act(() => appService.choose("app-9"));

        expect(container.querySelectorAll(".drawing__part")).toHaveLength(9);
        expect(container.querySelector(".drawing__sky")).toBe(sky);
        expect(container.querySelector(".drawing__scenery")).toBe(scenery);
    });

    it("builds up from nothing but the sky, and is left with no styles of its own", () => {
        vi.useFakeTimers();
        const container = mountDrawing(createAppService(3));
        const layers = [...container.querySelectorAll<SVGElement>("svg > g[class]:not(.drawing__part)")];
        expect(layers.map(({ style }) => style.opacity)).toEqual(["", "0", "0", "0", "0"]);
        expect(countStarted(container)).toBe(0);

        vi.advanceTimersByTime(5000);

        expect(countStarted(container)).toBe(3);
        expect([...container.querySelectorAll("[style]")].filter(element => element.getAttribute("style"))).toEqual([]);
    });

    it("builds up only the parts of another app when it is chosen", () => {
        vi.useFakeTimers();
        const appService = createAppService(3, 9);
        const container = mountDrawing(appService);
        vi.advanceTimersByTime(5000);

        act(() => appService.choose("app-9"));

        expect(countStarted(container)).toBe(0);
        expect([...container.querySelectorAll<SVGElement>(".drawing__scenery, .drawing__core, .drawing__app")].map(({ style }) => style.opacity)).toEqual(["", "", ""]);
        vi.advanceTimersByTime(5000);
        expect(countStarted(container)).toBe(9);
    });

    it("goes on as it was when an app that isn't chosen registers", () => {
        vi.useFakeTimers();
        const appService = createAppService(3);
        const container = mountDrawing(appService);
        vi.advanceTimersByTime(5000);

        act(() => appService.registerApp({ id: "late", title: "Late" }));

        expect(countStarted(container)).toBe(3);
        expect(vi.getTimerCount()).toBe(0);
    });

    it("stops building up once it is taken down", () => {
        vi.useFakeTimers();
        const { unmount } = mountOn(createAppService(3));
        const cancelled = vi.spyOn(globalThis, "cancelAnimationFrame");

        unmount();

        expect(cancelled).toHaveBeenCalledTimes(2);
    });
});
