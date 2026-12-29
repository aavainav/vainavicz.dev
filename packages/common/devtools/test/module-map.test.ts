import { createElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { mount } from "@common/testing";

import { ModuleMap } from "../src/components/module-map";
import { IMapModule } from "../src/map/tree";
import { ModuleService } from "../src/services/module";

import { fakeResizeObserver } from "./fake-resize-observer";
import { fewModules, manyModules } from "./sample-modules";

const wide = { height: 980, width: 840 };
const phone = { height: 420, width: 390 };

/** Draws the map of an app's modules, all of them loaded but those named. */
function drawMap(modules: ReadonlyArray<IMapModule>, { failed, loading }: { failed?: string; loading?: string } = {}): void {
    const moduleStatusService = new ModuleStatusService();
    for (const { dependencies = [], name } of modules) {
        moduleStatusService.setLoading(name);
        moduleStatusService.setArrived(name, [...dependencies]);
        if (name === failed) {
            moduleStatusService.setFailed(name, "configure", new Error("broken"));
        } else if (name !== loading) {
            moduleStatusService.setLoaded(name);
        }
    }

    const map = createElement(ModuleMap, { modules: new ModuleService(moduleStatusService).modules.value });
    mount(createElement(RouterProvider, { router: createMemoryRouter([{ path: "*", element: map }]) }));
}

/** The star of the module named. */
function findStar(name: string): Element | null {
    return document.querySelector(`#devtools-map__${name}`);
}

/** What each name shown on the map says, its status included. */
function readNames(): ReadonlyArray<string | null> {
    return [...document.querySelectorAll(".devtools-module-name")].map(name => name.textContent);
}

describe("ModuleMap", () => {
    it("draws a star for every module, a link to its page", () => {
        fakeResizeObserver(wide);
        drawMap(fewModules);

        const stars = [...document.querySelectorAll(".devtools-module-map__star")];

        expect(stars.map(star => star.getAttribute("href"))).toEqual(fewModules.map(({ name }) => `/devtools/${name}`));
        expect(findStar("project")?.getAttribute("aria-label")).toBe("project, loaded");
    });

    it("names every module, with no status under one that has loaded", () => {
        fakeResizeObserver(wide);
        drawMap(fewModules);

        expect(readNames()).toEqual(fewModules.map(({ name }) => name));
    });

    it("colours each star by its module, and dashes the way to a root alone", () => {
        fakeResizeObserver(wide);
        drawMap(fewModules);

        expect(findStar("workbench")?.classList).toContain("devtools--tone-shell");
        expect(findStar("react")?.classList).toContain("devtools--tone-root");
        expect(findStar("workspace")?.classList).toContain("devtools--tone-0");
        expect(document.querySelectorAll(".devtools-module-map__line--dashed")).toHaveLength(1);
        expect(document.querySelector(".devtools-module-map__line--dashed")?.classList).toContain("devtools--tone-root");
    });

    it("marks a module that failed: no core, a faint branch, and its status under its name", () => {
        fakeResizeObserver(wide);
        drawMap(fewModules, { failed: "project" });

        expect(findStar("project")?.classList).toContain("devtools--failed");
        expect(findStar("project")?.getAttribute("aria-label")).toBe("project, didn't load");
        expect(findStar("project")?.querySelector(".devtools-module-map__core")).toBeNull();
        expect(document.querySelectorAll(".devtools-module-map__line--faint")).toHaveLength(1);
        expect(document.querySelector(".devtools-module-name--failed")?.textContent).toBe("projectdidn't load");
    });

    it("marks one still loading, in its own colour, with its status under its name", () => {
        fakeResizeObserver(wide);
        drawMap(fewModules, { loading: "project" });

        expect(findStar("project")?.classList).toContain("devtools-module-map__star--loading");
        expect(findStar("project")?.classList).not.toContain("devtools--failed");
        expect(readNames()).toContain("projectloading…");
    });

    it("draws finer branches on a map with many tips", () => {
        fakeResizeObserver(wide);
        drawMap(manyModules);

        expect(document.querySelector(".devtools-module-map--crowded")).not.toBeNull();
    });

    it("gives every star at least 44 px to press", () => {
        fakeResizeObserver(phone);
        drawMap(manyModules);

        const targets = [...document.querySelectorAll(".devtools-module-map__target")];

        expect(targets).toHaveLength(manyModules.length);
        expect(targets.filter(target => Number(target.getAttribute("r")) < 22)).toEqual([]);
    });

    it("leaves out a name with no room", () => {
        fakeResizeObserver(phone);
        drawMap(manyModules);

        expect(readNames()).toContain("workbench");
        expect(readNames().length).toBeLessThan(manyModules.length);
    });

    it("is drawn again when its pane changes size", () => {
        const resize = fakeResizeObserver(wide);
        drawMap(manyModules);
        const before = findStar("workbench")?.querySelector("circle")?.getAttribute("cx");

        resize(phone);

        expect(before).toBe("420");
        expect(findStar("workbench")?.querySelector("circle")?.getAttribute("cx")).toBe("195");
    });

    it("draws nothing in a pane with no size", () => {
        fakeResizeObserver({ height: 0, width: 0 });
        drawMap(fewModules);

        expect(document.querySelector(".devtools-module-map")?.children).toHaveLength(0);
    });
});
