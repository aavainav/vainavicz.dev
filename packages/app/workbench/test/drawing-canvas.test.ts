import { act, createElement } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount, IMounted } from "@common/testing";

import { IAppService, AppService } from "../src";
import { DrawingCanvas } from "../src/components/drawing-canvas";
import { createAtom, createAtomParts } from "../src/drawings/atom";
import { createElectricGlobe, createElectricGlobeParts } from "../src/drawings/electric-globe";
import { createJupiter, createJupiterParts } from "../src/drawings/jupiter";
import { createSaturn } from "../src/drawings/saturn";
import { createSolarSystem, createSolarSystemParts } from "../src/drawings/solar-system";
import { createWindows, createWindowsParts } from "../src/drawings/windows";
import { IDrawing } from "../src/models/drawing";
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

/** Draws a drawing on the service given: Jupiter, unless another is. In a router, as the app's name is a link, and beside a list of apps. */
function mountOn(appService: AppService, drawing: IDrawing = createJupiter(), list: Element = document.createElement("ul")): IMounted {
    const services = createServices(registration => {
        registration.registerInstance(IAppService, appService);
        registration.register<IDrawingService, DrawingService>(IDrawingService, DrawingService);
    });
    return mount(createElement(MemoryRouter, undefined, createElement(ServicesContext.Provider, { value: services }, createElement(DrawingCanvas, { appList: { current: list }, drawing }))));
}

/** Draws a drawing on the service given, and answers what it is drawn in. */
function mountDrawing(appService: AppService, drawing?: IDrawing): HTMLElement {
    return mountOn(appService, drawing).container;
}

/** How many of a drawing's parts have started to draw themselves in. */
function countStarted(container: HTMLElement): number {
    return [...container.querySelectorAll<SVGElement>(".drawing__part")].filter(({ style }) => style.visibility !== "hidden").length;
}

/** The text of every element a selector finds. */
function toTexts(container: HTMLElement, selector: string): (string | null)[] {
    return [...container.querySelectorAll(selector)].map(element => element.textContent);
}

describe("DrawingCanvas", () => {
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

    it("draws a part's shapes in its colour, over the lines of every part", () => {
        const container = mountDrawing(createAppService(3), createAtom());
        const marks = [...container.querySelectorAll(".drawing__mark")];
        const parts = [...container.querySelectorAll(".drawing__part")];

        expect(marks.map(mark => mark.getAttribute("class"))).toEqual([0, 1, 2].map(tone => `drawing__mark drawing__mark--${tone}`));
        expect(marks.map(mark => mark.querySelectorAll(".drawing__shapes circle").length)).toEqual(createAtomParts(3).map(({ shapes }) => shapes?.length));
        expect(parts[2].compareDocumentPosition(marks[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("draws a part's stars in its colour, each group as one path of dots", () => {
        const container = mountDrawing(createAppService(3), createElectricGlobe());
        const groups = [...container.querySelectorAll(".drawing__shapes")].map(shapes => [...shapes.querySelectorAll(".drawing__stars")]);
        const lights = createElectricGlobeParts(3).map(({ shapes = [] }) => shapes.flatMap(shape => "size" in shape ? [shape] : []));

        expect(groups.flat().map(path => path.getAttribute("class"))).toEqual(lights.flat().map(() => "drawing__stars"));
        expect(groups.map(paths => paths.map(path => Number(path.getAttribute("stroke-width"))))).toEqual(lights.map(list => list.map(({ size }) => size)));
        expect(groups.map(paths => paths.map(path => path.getAttribute("d")?.split("M").length))).toEqual(lights.map(list => list.map(({ points }) => points.length + 1)));
        expect(groups.map(paths => paths.map(path => Number(path.getAttribute("opacity"))))).toEqual(lights.map(list => list.map(({ opacity }) => opacity)));
        // each star is a line of no length, which only its round ends show
        expect(groups.flat().filter(path => !/^(M[\d.]+ [\d.]+h0)+$/.test(path.getAttribute("d") ?? ""))).toEqual([]);
    });

    it("draws a part's shapes in order, lines among the circles, and fills the solid ones", () => {
        const container = mountDrawing(createAppService(3), createSolarSystem());
        const groups = [...container.querySelectorAll(".drawing__shapes")];
        const shapes = createSolarSystemParts(3).map(part => part.shapes ?? []);

        expect(groups.map(group => [...group.children].map(({ tagName }) => tagName))).toEqual(shapes.map(list => list.map(shape => "points" in shape ? "path" : "circle")));
        expect(groups.map(group => group.querySelectorAll(".drawing__line--solid").length)).toEqual([1, 1, 1]);
    });

    it("fills a line that hides what is behind it", () => {
        const groups = [...mountDrawing(createAppService(3), createWindows()).querySelectorAll(".drawing__shapes")];
        const shapes = createWindowsParts(3).map(part => part.shapes ?? []);

        expect(groups.map(group => [...group.children].map(child => child.matches(".drawing__line--filled")))).toEqual(shapes.map(list => list.map(shape => "points" in shape && "width" in shape && shape.isFilled === true)));
    });

    it("draws what a drawing has over Shrub's disc, under its label", () => {
        const drawing = createWindows();
        const core = mountDrawing(createAppService(1), drawing).querySelector(".drawing__core")!;

        expect(core.querySelectorAll(":scope > path, :scope > circle")).toHaveLength(1 + drawing.core.shapes!.length);
        expect(core.children[1].getAttribute("class")).toBe("drawing__line drawing__line--filled");
        expect(["opacity", "pathLength", "stroke-width"].map(name => core.children[1].getAttribute(name))).toEqual(["1", "1", "1.7"]);
        expect([...core.children].findIndex(child => child.querySelector("text") !== null || child.tagName === "text")).toBe(1 + drawing.core.shapes!.length);
    });

    it("grows a name that leans only partway wholly to its side, and centres one that doesn't lean", () => {
        const names = [...mountDrawing(createAppService(6), createAtom()).querySelectorAll(".drawing__name")];

        expect(names.map(name => name.getAttribute("text-anchor"))).toEqual(["start", "end", "start", "middle", "end", "start"]);
    });

    it("shows Shrub and the app's name, and says what is drawn", () => {
        const container = mountDrawing(createAppService(2));

        expect(toTexts(container, "#workbench-drawing__core text")).toEqual(["Shrub", "The core"]);
        expect(toTexts(container, "#workbench-drawing__app text")).toEqual(["App 2 →", "Built on Shrub"]);
        expect(container.querySelector("#workbench-drawing__app a")?.getAttribute("href")).toBe("/app/app-2");
        expect(container.querySelector("[role=img]")?.getAttribute("aria-label")).toBe("App 2, built on Shrub with module-0, module-1");
    });

    it("shows only Shrub and the app's name for an app that needs no modules", () => {
        const container = mountDrawing(createAppService(0));

        expect(toTexts(container, "text")).toEqual(["Shrub", "The core", "App 0 →", "Built on Shrub"]);
        expect(container.querySelector(".drawing__part")).toBeNull();
        expect(container.querySelector("[role=img]")?.getAttribute("aria-label")).toBe("App 0, built on Shrub");
    });

    it("shows only Shrub before any app has registered, then the first one", async () => {
        const appService = createAppService();
        const container = mountDrawing(appService);
        expect(toTexts(container, "text")).toEqual(["Shrub", "The core"]);

        await act(async () => appService.registerApp({ id: "late", title: "Late" }));

        expect(toTexts(container, "#workbench-drawing__app text")).toEqual(["Late →", "Built on Shrub"]);
    });

    it("draws the sky first, then the scenery, then the parts and Shrub", () => {
        const layers = [...mountDrawing(createAppService(1)).querySelectorAll("svg > g[role=img] > g[class], svg > g[class]")];

        expect(layers.map(layer => layer.getAttribute("class"))).toEqual(["drawing__sky", "drawing__scenery", "drawing__part drawing__part--0", "drawing__halo", "drawing__core", "drawing__mark drawing__mark--0", "drawing__app"]);
        expect(layers.map(layer => layer.querySelectorAll(".drawing__stars").length > 0)).toEqual([true, false, false, false, false, false, false]);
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
        const layers = [...container.querySelectorAll<SVGElement>("svg > g[role=img] > g[class]:not(.drawing__part), svg > g[class]")];
        // the sky; then the scenery, the halo, Shrub, a mark for each part and the app's name
        expect(layers.map(({ style }) => style.opacity)).toEqual(["", "0", "0", "0", "0", "0", "0", "0"]);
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

    it("keeps the names of the app chosen clear of the list of apps", () => {
        const stop = vi.fn();
        const keepClear = vi.spyOn(DrawingService.prototype, "keepClear").mockReturnValue(stop);
        const appService = createAppService(3, 9);
        const list = document.createElement("ul");
        const { container } = mountOn(appService, createJupiter(), list);
        expect(keepClear).toHaveBeenLastCalledWith([...container.querySelectorAll(".drawing__name")], list);

        act(() => appService.choose("app-9"));

        expect(stop).toHaveBeenCalledTimes(1);
        expect(keepClear).toHaveBeenLastCalledWith([...container.querySelectorAll(".drawing__name")], list);
        expect(keepClear.mock.lastCall?.[0]).toHaveLength(9);
    });

    it("draws what is in front of the parts, under Shrub", () => {
        const drawing = createSaturn();
        const container = mountDrawing(createAppService(3), drawing);
        const halo = container.querySelector(".drawing__halo")!;
        const parts = [...container.querySelectorAll(".drawing__part")];

        // the lines, then the halo's circles
        expect([...halo.children].map(({ tagName }) => tagName)).toEqual([...drawing.core.front!.map(() => "path"), ...drawing.core.halo.map(() => "circle")]);
        expect(halo.children[0].getAttribute("class")).toBe("drawing__line drawing__line--filled");
        expect(parts[2].compareDocumentPosition(halo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("stops building up once it is taken down", () => {
        vi.useFakeTimers();
        const { unmount } = mountOn(createAppService(3));
        const cancelled = vi.spyOn(globalThis, "cancelAnimationFrame");

        unmount();

        expect(cancelled).toHaveBeenCalledTimes(2);
    });
});
