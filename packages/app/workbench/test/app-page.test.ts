import { act } from "react";
import { IModule } from "@shrub/core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IModuleBootstrapper } from "@common/module-loader";
import { waitFor } from "@common/testing";

import { IWorkbenchConfiguration, WorkbenchBootstrapper } from "../src";

/** Starts the site as main.tsx does, at the address given, and waits for the shell alone. */
async function startSite(path: string, ...bootstrappers: IModuleBootstrapper[]): Promise<void> {
    window.history.replaceState(undefined, "", path);
    document.body.innerHTML = `<div id="root"></div>`;
    void WorkbenchBootstrapper.start({ bootstrappers });
    await waitFor(() => document.querySelector("#workbench") !== null);
}

/** Makes the module of an app, which registers it. */
function createAppModule(name: string, title: string): IModule {
    return { name, configure: ({ config }) => config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerApp({ id: name, title }) };
}

/** What the page open is titled. */
function readTitle(): string | null | undefined {
    return document.querySelector("#workbench-main h1")?.textContent;
}

describe("AppPage", () => {
    afterEach(() => window.history.replaceState(undefined, "", "/"));

    it("opens from the app's name in the drawing, at its top with the focus on its title, and closes by the way back", async () => {
        await startSite("/", { name: "first", load: async () => createAppModule("first", "First") });
        await waitFor(() => document.querySelector("#workbench-drawing__app a") !== null);
        const scrolled = vi.spyOn(window, "scrollTo");

        act(() => document.querySelector("#workbench-drawing__app a")!.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })));
        expect(window.location.pathname).toBe("/app/first");
        expect(readTitle()).toBe("First");
        expect(document.activeElement?.id).toBe("workbench-app__title");
        expect(scrolled).toHaveBeenLastCalledWith(0, 0);
        expect(document.querySelector("#workbench-headline")).toBeNull();

        act(() => document.querySelector<HTMLElement>("#workbench-app__back")!.click());
        expect(window.location.pathname).toBe("/");
        expect(document.querySelector("#workbench-headline")).not.toBeNull();
    });

    it("opens at its address before its app has arrived, then names it, leaving the focus alone", async () => {
        const { promise, resolve } = Promise.withResolvers<IModule>();
        await startSite("/app/late", { name: "late", load: () => promise });
        expect(readTitle()).toBe("Loading…");

        await act(async () => resolve(createAppModule("late", "Late")));
        await waitFor(() => readTitle() === "Late");
        expect(document.activeElement).toBe(document.body);
    });

    it("says its app didn't load", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);

        await startSite("/app/broken", { name: "broken", load: () => Promise.reject(new Error("No chunk.")) });

        await waitFor(() => readTitle() === "This app didn’t load");
    });

    it("says there is no app at an address none has, a module that isn't one included", async () => {
        await startSite("/app/unknown");
        expect(readTitle()).toBe("Nothing here");

        await startSite("/app/react");
        expect(readTitle()).toBe("Nothing here");
    });
});
