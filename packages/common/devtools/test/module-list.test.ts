import { createElement } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { mount } from "@common/testing";

import { ModuleList } from "../src/components/module-list";
import { ModuleService } from "../src/services/module";

import { fewModules } from "./sample-modules";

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

/** Draws the list of what the loader has recorded, with the pointer on the module named, if any. */
function drawList(moduleStatusService: ModuleStatusService, pointed?: string): void {
    const modules = new ModuleService(moduleStatusService).modules.value;
    const shell = modules.find(({ tone }) => tone === "shell")!;
    mount(createElement(MemoryRouter, undefined, createElement(ModuleList, { modules, pointed, shell, onPoint: () => undefined })));
}

/** What the row of the module named says. */
function readRow(name: string): string | null | undefined {
    return document.querySelector(`#devtools-list__module-${name}`)?.textContent;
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
        expect(document.querySelector(".devtools-error-panel")).toBeNull();
        expect(readRow("workspace")).toBe("workspace +0.18 s →");
    });

    it("gives no time when none of the loaded modules has one, and says how many are still to come", () => {
        drawList(createApp());

        expect(readSummary()).toBe("2 of 3 modules loaded. 1 module still to come.");
        expect(readRow("react")).toBe("react – →");
        expect(readRow("workspace")).toBe("workspace – Loading…");
    });

    it("leaves out when a failed module arrived, and says it didn't load", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("workspace", ["workbench"], 310);
        moduleStatusService.setFailed("workspace", "configure", new Error("no project"));

        drawList(moduleStatusService);

        expect(readSummary()).toBe("2 of 3 modules loaded.");
        expect(readRow("workspace")).toBe("workspace +0.31 s Didn't load");
        expect(document.querySelector("#devtools-list__module-workspace")?.classList).toContain("devtools--failed");
    });

    it("shows a panel for each module that failed of itself, and none for those that failed with it", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setFailed("workspace", "import", new Error("offline"));
        moduleStatusService.setArrived("reports", ["workbench"]);
        moduleStatusService.setFailed("reports", "configure", new Error("no data"));
        moduleStatusService.setArrived("charts", ["reports"]);
        moduleStatusService.setFailed("charts", "configure", new Error("It needs reports, which failed."));

        drawList(moduleStatusService);

        const titles = [...document.querySelectorAll(".devtools-error-panel__title")].map(title => title.textContent);
        expect(titles).toEqual(["workspace failed in import", "reports failed in configure"]);
    });

    it("groups the modules by what they plug into, the shell's roots last", () => {
        const moduleStatusService = new ModuleStatusService();
        fewModules.forEach(({ dependencies = [], name }) => {
            moduleStatusService.setArrived(name, dependencies);
            moduleStatusService.setLoaded(name);
        });

        drawList(moduleStatusService);

        const groups = [...document.querySelectorAll("section")].map(group => ({
            links: [...group.querySelectorAll("a")].map(link => link.getAttribute("href")),
            note: group.querySelector("p")?.textContent,
            title: group.querySelector("h2")?.textContent
        }));
        expect(groups).toEqual([
            { links: ["/devtools/workspace", "/devtools/services"], note: "2 modules plug into it.", title: "workbench" },
            { links: ["/devtools/project"], note: "One module plugs into it.", title: "workspace" },
            { links: ["/devtools/react"], note: "What workbench itself needs.", title: "Roots" }
        ]);
    });

    it("marks the row of the module pointed at, wherever the pointer is", () => {
        drawList(createApp(), "react");

        const marked = [...document.querySelectorAll(".devtools-module-list__row--pointed")].map(({ id }) => id);

        expect(marked).toEqual(["devtools-list__module-react"]);
    });
});
