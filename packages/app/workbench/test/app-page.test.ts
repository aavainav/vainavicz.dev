import { act, createElement, ComponentType, Fragment } from "react";
import { IModule } from "@shrub/core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IModuleBootstrapper } from "@common/module-loader";
import { waitFor } from "@common/testing";

import { IWorkbenchConfiguration, AppDescription, AppFact, AppFacts, AppModules, AppSample, WorkbenchBootstrapper, WorkbenchModule } from "../src";

/** Starts the site as main.tsx does, at the address given, and waits for the shell alone. */
async function startSite(path: string, ...bootstrappers: IModuleBootstrapper[]): Promise<void> {
    window.history.replaceState(undefined, "", path);
    document.body.innerHTML = `<div id="root"></div>`;
    void WorkbenchBootstrapper.start({ bootstrappers });
    await waitFor(() => document.querySelector("#workbench") !== null);
}

/** Makes the module of an app, which registers it, with the page given, if any. */
function createAppModule(name: string, title: string, page?: ComponentType): IModule {
    return { name, configure: ({ config }) => config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerApp({ id: name, page, title }) };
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

    it("shows the page its app registered, under the app's title", async () => {
        const page = (): React.JSX.Element => createElement(Fragment, undefined,
            createElement(AppDescription, { children: "What it is." }),
            createElement(AppFacts, {
                children: [
                    createElement(AppFact, { key: "built-with", children: "Care", name: "Built with" }),
                    createElement(AppFact, { key: "source", children: "Somewhere", link: "https://example.com/source", name: "Source" }),
                    createElement(AppFact, { key: "modules", children: createElement(AppModules, { app: "full" }), name: "Modules" })
                ]
            }),
            createElement(AppSample, { code: "const one = 1;\nconst two = 2;", file: "src/numbers.ts" }));

        await startSite("/app/full", { name: "full", load: async () => ({ ...createAppModule("full", "Full", page), dependencies: [WorkbenchModule] }) });
        await waitFor(() => readTitle() === "Full");

        expect(document.querySelector("#workbench-app__description")?.textContent).toBe("What it is.");
        expect([...document.querySelectorAll("#workbench-app__facts dt")].map(name => name.textContent)).toEqual(["Built with", "Source", "Modules"]);
        expect([...document.querySelectorAll("#workbench-app__facts dd")].map(value => value.textContent)).toEqual(["Care", "Somewhere ↗", "workbenchreactreact-router"]);
        expect([...document.querySelectorAll("#workbench-app__facts a")].map(link => link.getAttribute("href"))).toEqual(["https://example.com/source"]);
        expect(document.querySelector("#workbench-app__sample figcaption")?.textContent).toBe("From src/numbers.ts");
        expect(document.querySelector("#workbench-app__sample code")?.textContent).toBe("const one = 1;\nconst two = 2;");
        expect(document.querySelector("#workbench-app__text")).toBeNull();
    });

    it("says that a page stopped working when it throws, and keeps the shell and the way back", async () => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const page = (): React.JSX.Element => { throw new Error("No page."); };

        await startSite("/app/faulty", { name: "faulty", load: async () => createAppModule("faulty", "Faulty", page) });
        await waitFor(() => readTitle() === "Faulty");

        expect(document.querySelector("#workbench-app__failed")).not.toBeNull();
        expect(document.querySelector("#workbench-header")).not.toBeNull();
        act(() => document.querySelector<HTMLElement>("#workbench-app__back")!.click());
        expect(document.querySelector("#workbench-headline")).not.toBeNull();
    });

    it("says there is more to come for an app that registered no page", async () => {
        await startSite("/app/bare", { name: "bare", load: async () => createAppModule("bare", "Bare") });
        await waitFor(() => readTitle() === "Bare");
        expect(document.querySelector("#workbench-app__text")?.textContent).toBe("There’s more to come here.");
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
