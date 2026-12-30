import { act, createElement } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { mount } from "@common/testing";

import { ModulePage } from "../src/components/module-page";
import { ModuleService } from "../src/services/module";

/** An app whose main bundle brought `workbench`, with `reports` still to arrive. */
function createApp(): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("workbench", []);
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setLoading("reports");
    return moduleStatusService;
}

/** Draws the page of the module named, `reports` unless given. */
function drawPage(moduleStatusService: ModuleStatusService, name = "reports", onPoint: (name: string | undefined) => void = () => undefined): void {
    const modules = new ModuleService(moduleStatusService).modules.value;
    const module = modules.find(entry => entry.name === name)!;
    mount(createElement(MemoryRouter, undefined, createElement(ModulePage, { module, modules, onPoint })));
}

/** What a part of the page says. */
function read(part: string): string | null | undefined {
    return document.querySelector(`#devtools-module__${part}`)?.textContent;
}

/** What the panel says of the modules that need this one; nothing with no panel. */
function readEffect(): string | null | undefined {
    return document.querySelector(".devtools-error-panel__effect")?.textContent;
}

describe("ModulePage", () => {
    it("names the module, says when it loaded, and links back to every module", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"], 312);
        moduleStatusService.setLoaded("reports");

        drawPage(moduleStatusService);

        expect(document.querySelector("h1")?.textContent).toBe("reports");
        expect(read("status")).toBe("Loaded");
        expect(read("summary")).toBe("Loaded 0.31 s after the page started.");
        expect(document.querySelector("#devtools-module__back")?.getAttribute("href")).toBe("/devtools");
        expect(document.querySelector(".devtools-error-panel")).toBeNull();
    });

    it("says how a loaded module with no time of its own came", () => {
        drawPage(createApp(), "workbench");

        expect(read("summary")).toBe("Loaded with the page, or with a module that needs it.");
    });

    it("says that a module hasn't arrived", () => {
        drawPage(createApp());

        expect(read("status")).toBe("Loading…");
        expect(read("summary")).toBe("It hasn't arrived yet.");
    });

    it.each([
        { arrivedAt: 312, summary: "It arrived 0.31 s after the page started, and is still loading." },
        { arrivedAt: undefined, summary: "It has arrived, and is still loading." }
    ])("says that one that arrived at $arrivedAt is still loading", ({ arrivedAt, summary }) => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"], arrivedAt);

        drawPage(moduleStatusService);

        expect(read("summary")).toBe(summary);
    });

    it("says where a module failed, and that everything else carried on", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"], 312);
        moduleStatusService.setFailed("reports", "configure", new Error("no data"));

        drawPage(moduleStatusService);

        expect(read("status")).toBe("Didn't load");
        expect(read("summary")).toBe("It arrived 0.31 s after the page started, then failed in configure. Everything else carried on.");
        expect(document.querySelector("#devtools-module")?.classList).toContain("devtools--failed");
        expect(document.querySelector(".devtools-error-panel__message")?.textContent).toBe("Error: no data");
        expect(document.querySelector(".devtools-error-panel a")).toBeNull();
        expect(readEffect()).toBe("No other module needs it, so everything else carried on.");
    });

    it("gives no time for one that failed before it arrived", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setFailed("reports", "import", new Error("offline"));

        drawPage(moduleStatusService);

        expect(read("summary")).toBe("It failed in import. Everything else carried on.");
    });

    it.each([
        { effect: "charts needs it, so it failed too.", name: "reports" },
        { effect: "No other module needs it.", name: "charts" }
    ])("doesn't say that everything else carried on when two failed together, on the page of $name", ({ effect, name }) => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"]);
        moduleStatusService.setFailed("reports", "configure", new Error("no data"));
        moduleStatusService.setArrived("charts", ["reports"]);
        moduleStatusService.setFailed("charts", "configure", new Error("It needs reports, which failed."));

        drawPage(moduleStatusService, name);

        expect(read("summary")).toBe("It failed in configure.");
        expect(readEffect()).toBe(effect);
    });

    it("links to the modules it needs and those that need it, each in its own colour", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"]);
        moduleStatusService.setArrived("charts", ["reports"]);
        moduleStatusService.setArrived("report-list", ["charts", "reports"]);
        moduleStatusService.setFailed("report-list", "configure", new Error("no list"));

        drawPage(moduleStatusService);

        const links = [...document.querySelectorAll("section a")].map(link => [link.closest("section")!.id, link.getAttribute("href"), link.className.replace("devtools-module-page__link ", "")]);
        expect(links).toEqual([
            ["devtools-module__needs", "/devtools/workbench", "devtools--tone-shell"],
            ["devtools-module__needed-by", "/devtools/charts", "devtools--tone-1"],
            ["devtools-module__needed-by", "/devtools/report-list", "devtools--tone-2 devtools--failed"]
        ]);
    });

    it("says so when it needs no other module, and none needs it", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setArrived("workbench", []);

        drawPage(moduleStatusService, "workbench");

        expect(read("needs")).toBe("NeedsNo other module.");
        expect(read("needed-by")).toBe("Needed byNo other module.");
    });

    it("says that what it needs isn't known before it arrives, or once its import has failed", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setLoading("charts");
        moduleStatusService.setFailed("charts", "import", new Error("offline"));

        drawPage(moduleStatusService);
        drawPage(moduleStatusService, "charts");

        const needs = [...document.querySelectorAll("#devtools-module__needs p")].map(({ textContent }) => textContent);
        expect(needs).toEqual(["Not known until it arrives.", "Not known, as its import failed."]);
    });

    it("shows the steps the module loaded in", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"], 312, ["configure"]);
        moduleStatusService.setLoaded("reports");

        drawPage(moduleStatusService);

        const said = [...document.querySelectorAll("#devtools-module__steps li")].map(({ textContent }) => textContent);
        expect(said).toEqual(["import Ran", "initialize Not used", "configureServices Not used", "configure Ran"]);
    });

    it("points at a module with the pointer or the focus on its link", () => {
        const onPoint = vi.fn();
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"]);
        drawPage(moduleStatusService, "reports", onPoint);
        const link = document.querySelector<HTMLAnchorElement>("#devtools-module__needs a")!;

        act(() => void link.dispatchEvent(new MouseEvent("pointerover", { bubbles: true })));
        act(() => void link.dispatchEvent(new MouseEvent("pointerout", { bubbles: true })));
        act(() => link.focus());
        act(() => link.blur());

        expect(onPoint.mock.calls).toEqual([["workbench"], [undefined], ["workbench"], [undefined]]);
    });
});
