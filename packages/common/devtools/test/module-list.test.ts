import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { mount } from "@common/testing";

import { ModuleList } from "../src/components/module-list";
import { ModuleService } from "../src/services/module";

/** An app whose main bundle brought `react` and `workbench`, with `workspace`, which needs `workbench`, still loading. */
function createApp(): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("react", []);
    moduleStatusService.setLoaded("react");
    moduleStatusService.setArrived("workbench", ["react"]);
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setLoading("workspace");
    return moduleStatusService;
}

/** Draws the list of what the loader has recorded. */
function drawList(moduleStatusService: ModuleStatusService): void {
    const modules = new ModuleService(moduleStatusService).modules.value;
    const shell = modules.find(({ tone }) => tone === "shell")!;
    mount(createElement(ModuleList, { modules, shell }));
}

/** What the summary says. */
function readSummary(): string | null | undefined {
    return document.querySelector("#devtools-list__summary")?.textContent;
}

describe("ModuleList", () => {
    it("names the shell, and says when the last module arrived once all have loaded", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("workspace", ["workbench"], 184);
        moduleStatusService.setLoaded("workspace");

        drawList(moduleStatusService);

        expect(document.querySelector("h1")?.textContent).toBe("Modules for workbench");
        expect(readSummary()).toBe("All 3 modules loaded, the last 0.18 s after the page started.");
    });

    it("gives no time when none of the loaded modules has one, and says how many are still to come", () => {
        drawList(createApp());

        expect(readSummary()).toBe("2 of 3 modules loaded. 1 module still to come.");
    });

    it("leaves out when a failed module arrived", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("workspace", ["workbench"], 310);
        moduleStatusService.setFailed("workspace", "configure", new Error("no project"));

        drawList(moduleStatusService);

        expect(readSummary()).toBe("2 of 3 modules loaded.");
    });
});
