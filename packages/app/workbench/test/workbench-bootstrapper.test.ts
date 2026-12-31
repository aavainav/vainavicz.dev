import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IModule } from "@shrub/core";
import { IModuleBootstrapper } from "@common/module-loader";
import { waitFor } from "@common/testing";

import { WorkbenchBootstrapper } from "../src";
import { createAtom } from "../src/drawings/atom";
import { createChord } from "../src/drawings/chord";
import { createElectricGlobe } from "../src/drawings/electric-globe";
import { createJupiter } from "../src/drawings/jupiter";
import { createSaturn } from "../src/drawings/saturn";
import { createSolarSystem } from "../src/drawings/solar-system";
import { createWindows } from "../src/drawings/windows";
import { IDrawing } from "../src/models/drawing";
import { DrawingService } from "../src/services/drawing";
import { DrawingPickerService } from "../src/services/drawing-picker";

/** Starts the site as main.tsx does, at the address given, and waits for the shell alone. */
async function startSite(path: string, ...bootstrappers: IModuleBootstrapper[]): Promise<void> {
    window.history.replaceState(undefined, "", path);
    document.body.innerHTML = `<div id="root"></div>`;
    void WorkbenchBootstrapper.start({ bootstrappers });
    await waitFor(() => document.querySelector("#workbench") !== null);
}

describe("WorkbenchBootstrapper", () => {
    afterEach(() => window.history.replaceState(undefined, "", "/"));

    it("draws the shell: the header, the main area and the footer", async () => {
        await startSite("/");

        expect([...document.querySelector("#workbench")!.children].map(element => element.id)).toEqual(["workbench-header", "workbench-main", "workbench-footer"]);
    });

    it("draws the headline as the page's title", async () => {
        await startSite("/");

        expect([...document.querySelectorAll("h1")].map(element => element.textContent)).toEqual(["I build apps from small modular code"]);
    });

    it("draws the shell at any address", async () => {
        await startSite("/some/page");

        expect(document.querySelector("#workbench-header__brand")?.getAttribute("href")).toBe("/");
    });

    it("registers each drawing once, under the id of what it loads", async () => {
        const registered = vi.spyOn(DrawingPickerService.prototype, "registerDrawing");

        await startSite("/");

        const loaded = await Promise.all(registered.mock.calls.map(async ([{ id, load }]) => ({ id, name: (await load()).name })));
        expect(loaded).toEqual([{ id: "atom", name: createAtom().name }, { id: "chord", name: createChord().name }, { id: "electric-globe", name: createElectricGlobe().name }, { id: "jupiter", name: createJupiter().name }, { id: "saturn", name: createSaturn().name }, { id: "solar-system", name: createSolarSystem().name }, { id: "windows", name: createWindows().name }]);
    });

    it("picks one drawing, and draws the shell before it has arrived", async () => {
        const { promise, resolve } = Promise.withResolvers<IDrawing>();
        const load = vi.fn(() => promise);
        const registerDrawing = DrawingPickerService.prototype.registerDrawing;
        vi.spyOn(DrawingPickerService.prototype, "registerDrawing").mockImplementation(function (this: DrawingPickerService, drawing) {
            registerDrawing.call(this, { ...drawing, load });
        });

        await startSite("/");
        expect(document.querySelector("#workbench-headline")).not.toBeNull();
        expect(document.querySelector("#workbench-drawing svg")).toBeNull();

        await act(async () => resolve(createJupiter()));
        await waitFor(() => document.querySelector("#workbench-drawing svg") !== null);
        expect(load).toHaveBeenCalledTimes(1);
    });

    it("keeps the names in the drawing clear of the page's list of apps", async () => {
        const keepClear = vi.spyOn(DrawingService.prototype, "keepClear");

        await startSite("/");
        await waitFor(() => document.querySelector("#workbench-drawing svg") !== null);

        await waitFor(() => keepClear.mock.lastCall?.[1] === document.querySelector("#workbench-apps"));
    });

    it("draws the shell before a module main.tsx lists has arrived, then configures the module once it lands", async () => {
        const { promise, resolve } = Promise.withResolvers<IModule>();
        let isConfigured = false;
        await startSite("/", { name: "late", load: () => promise });
        expect(isConfigured).toBe(false);

        await act(async () => resolve({ name: "late", configure: () => { isConfigured = true; } }));
        await waitFor(() => isConfigured);
    });
});
