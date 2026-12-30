import { createElement } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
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
function drawPage(moduleStatusService: ModuleStatusService, name = "reports"): void {
    const modules = new ModuleService(moduleStatusService).modules.value;
    const module = modules.find(entry => entry.name === name)!;
    mount(createElement(MemoryRouter, undefined, createElement(ModulePage, { module, modules })));
}

/** What a part of the page says. */
function read(part: string): string | null | undefined {
    return document.querySelector(`#devtools-module__${part}`)?.textContent;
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
    });

    it("gives no time for one that failed before it arrived", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setFailed("reports", "import", new Error("offline"));

        drawPage(moduleStatusService);

        expect(read("summary")).toBe("It failed in import. Everything else carried on.");
    });

    it.each(["reports", "charts"])("doesn't say that everything else carried on when two failed together, on the page of %s", name => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("reports", ["workbench"]);
        moduleStatusService.setFailed("reports", "configure", new Error("no data"));
        moduleStatusService.setArrived("charts", ["reports"]);
        moduleStatusService.setFailed("charts", "configure", new Error("It needs reports, which failed."));

        drawPage(moduleStatusService, name);

        expect(read("summary")).toBe("It failed in configure.");
    });
});
