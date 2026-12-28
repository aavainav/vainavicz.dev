import { afterEach, describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { IReactRouterService } from "@common/react-router";
import { fakeMediaQueryList } from "@common/testing";

import { ModuleService } from "../src/services/module";
import { NavigationService } from "../src/services/navigation";
import { ShrubService } from "../src/services/shrub";
import { createRouter } from "./create-router";
import { fakeCanvas } from "./fake-canvas";

/** Defines a shrub grown for a test. */
interface IGrownShrub {
    /** Where each module is, for a test to change. */
    readonly moduleStatusService: ModuleStatusService;
    /** The router, for a test to open a page with. */
    readonly routerService: IReactRouterService;
    /** The service growing it. */
    readonly shrubService: ShrubService;
    /** The elements over its tips, `red` then `blue`, each in the colour it is named for. */
    readonly tips: HTMLElement[];

    /** Stops drawing it. */
    stop: () => void;
}

/** Grows a shrub for a site listing `blue`, for events, before `red`, for the interface, both still loading. */
function growShrub(): IGrownShrub {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setLoading("blue", "events");
    moduleStatusService.setLoading("red", "interface");
    const routerService = createRouter();
    const shrubService = new ShrubService(new ModuleService(moduleStatusService), new NavigationService(routerService));

    const tips = ["red", "blue"].map(color => {
        const tip = document.createElement("a");
        tip.style.color = color;
        return tip;
    });
    document.body.replaceChildren(...tips);
    return { moduleStatusService, routerService, shrubService, stop: shrubService.draw(document.createElement("canvas"), tips), tips };
}

/** The branches that have reached their tips, by name. */
function readArrived(shrubService: ShrubService): string[] {
    return shrubService.getBranches().filter(branch => branch.hasArrived).map(branch => branch.name);
}

/** The branches lit, by name: one at most. */
function readLit(shrubService: ShrubService): string[] {
    return shrubService.getBranches().filter(branch => branch.isLit).map(branch => branch.name);
}

/** The colour the browser answers for one a style names. */
function toComputed(color: string): string {
    const element = document.createElement("a");
    element.style.color = color;
    return getComputedStyle(element).color;
}

describe("ShrubService", () => {
    afterEach(() => history.replaceState(null, "", "/"));

    it("has a branch for each module, in the categories' order", () => {
        fakeCanvas();
        const { shrubService } = growShrub();

        expect(shrubService.getBranches()).toEqual([
            { category: "interface", hasArrived: false, isLit: false, name: "red", status: "loading" },
            { category: "events", hasArrived: false, isLit: false, name: "blue", status: "loading" }
        ]);
    });

    it("brings a branch to its tip once its module loads, and no other", () => {
        const { run } = fakeCanvas();
        const { moduleStatusService, shrubService } = growShrub();

        run(30);
        expect(readArrived(shrubService)).toEqual([]);

        moduleStatusService.setLoaded("blue");
        run(3);
        expect(readArrived(shrubService)).toEqual(["blue"]);
    });

    it("brings the branch of a module that failed to its tip, to say so there", () => {
        const { run } = fakeCanvas();
        const { moduleStatusService, shrubService } = growShrub();

        moduleStatusService.setFailed("red", "import", new Error("offline"));
        run(3);

        expect(readArrived(shrubService)).toEqual(["red"]);
    });

    it("grows a branch whose module loaded before the shrub was drawn", () => {
        const { run } = fakeCanvas();
        const { moduleStatusService, shrubService, stop, tips } = growShrub();
        stop();
        moduleStatusService.setLoaded("red");

        shrubService.draw(document.createElement("canvas"), tips);
        run(3);

        expect(readArrived(shrubService)).toEqual(["red"]);
    });

    it("raises every branch as a module loads, and again as its branch reaches its tip", () => {
        const { run } = fakeCanvas();
        const { moduleStatusService, shrubService } = growShrub();
        const changed = vi.fn();
        shrubService.onChanged(changed);

        moduleStatusService.setLoaded("red");
        run(3);

        const blue = { category: "events", hasArrived: false, isLit: false, name: "blue", status: "loading" };
        const red = { category: "interface", isLit: false, name: "red", status: "loaded" };
        expect(changed.mock.calls).toEqual([[[{ ...red, hasArrived: false }, blue]], [[{ ...red, hasArrived: true }, blue]]]);
    });

    it("lights the branch pointed at, one at a time, raising every branch", () => {
        fakeCanvas();
        const { shrubService } = growShrub();
        const changed = vi.fn();
        shrubService.onChanged(changed);

        shrubService.pointAt("red");
        shrubService.pointAt("blue");
        expect(readLit(shrubService)).toEqual(["blue"]);

        shrubService.pointAt(undefined);
        expect(readLit(shrubService)).toEqual([]);
        expect(changed).toHaveBeenCalledTimes(3);
    });

    it("keeps the branch of the page open lit, but while another is pointed at", async () => {
        fakeCanvas();
        const { routerService, shrubService } = growShrub();

        await routerService.router.navigate("/module/red");
        expect(readLit(shrubService)).toEqual(["red"]);

        shrubService.pointAt("blue");
        expect(readLit(shrubService)).toEqual(["blue"]);

        shrubService.pointAt(undefined);
        expect(readLit(shrubService)).toEqual(["red"]);
    });

    it("forgets what was pointed at to open a page, as its row is gone before the pointer leaves it", async () => {
        fakeCanvas();
        const { routerService, shrubService } = growShrub();

        shrubService.pointAt("red");
        await routerService.router.navigate("/module/red");
        await routerService.router.navigate("/");

        expect(readLit(shrubService)).toEqual([]);
    });

    it("lays each element over its branch's tip, from left to right", () => {
        fakeCanvas();
        const { tips } = growShrub();

        const [red, blue] = tips.map(tip => parseFloat(tip.style.left));
        expect(red).toBeGreaterThan(0);
        expect(blue).toBeGreaterThan(red);
        expect(blue).toBeLessThan(480);
    });

    it("draws each branch in its element's colour, read again when the system's theme changes", () => {
        const listeners: Array<() => void> = [];
        vi.stubGlobal("matchMedia", (query: string) => ({ ...fakeMediaQueryList(query, false), addEventListener: (_: string, listener: () => void) => listeners.push(listener) }));
        const { run, strokes } = fakeCanvas();
        const { moduleStatusService, tips } = growShrub();
        moduleStatusService.setLoaded("red");
        run(3);
        expect(strokes).toContain(toComputed("red"));

        tips[0].style.color = "green";
        listeners.forEach(listener => listener());
        strokes.clear();
        run(1);

        expect(strokes).toContain(toComputed("green"));
        expect(strokes).not.toContain(toComputed("red"));
    });

    it("draws no more once it is stopped", () => {
        const { isDrawing } = fakeCanvas();
        const { stop } = growShrub();
        expect(isDrawing()).toBe(true);

        stop();

        expect(isDrawing()).toBe(false);
    });

    it("draws nothing in a browser with no canvas", () => {
        const { isDrawing } = fakeCanvas();
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

        growShrub().stop();

        expect(isDrawing()).toBe(false);
    });
});
