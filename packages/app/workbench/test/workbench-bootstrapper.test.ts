import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IModule } from "@shrub/core";
import { IModuleBootstrapper } from "@common/module-loader";
import { waitFor } from "@common/testing";

import { WorkbenchBootstrapper } from "../src";
import { IDrawing } from "../src/drawings/drawing";
import { createJupiter } from "../src/drawings/jupiter";
import { drawings } from "../src/drawings/list";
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

    it("registers every drawing listed with the picker", async () => {
        const registered = vi.spyOn(DrawingPickerService.prototype, "registerDrawing");

        await startSite("/");

        expect(registered.mock.calls.map(([drawing]) => drawing)).toEqual(drawings);
    });

    it("picks one drawing, and draws the shell before it has arrived", async () => {
        const { promise, resolve } = Promise.withResolvers<IDrawing>();
        const loads = drawings.map(drawing => vi.spyOn(drawing, "load").mockReturnValue(promise));

        await startSite("/");
        expect(document.querySelector("#workbench-headline")).not.toBeNull();
        expect(document.querySelector("#workbench-drawing svg")).toBeNull();

        await act(async () => resolve(createJupiter()));
        await waitFor(() => document.querySelector("#workbench-drawing svg") !== null);
        expect(loads.flatMap(load => load.mock.calls)).toHaveLength(1);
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
