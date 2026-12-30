import { act, createElement } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { mount } from "@common/testing";

import { ErrorPanel, IErrorPanelProps } from "../src/components/error-panel";
import { ModuleService } from "../src/services/module";

/** An app whose `reports` failed as it configured, throwing the error given. */
function createApp(error: unknown = new Error("offline")): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setArrived("workbench", []);
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setArrived("reports", ["workbench"], undefined, ["configure"]);
    moduleStatusService.setFailed("reports", "configure", error);
    return moduleStatusService;
}

/** Adds a module that failed because one it needs did. */
function addFailed(moduleStatusService: ModuleStatusService, name: string, needed: string): void {
    moduleStatusService.setArrived(name, [needed]);
    moduleStatusService.setFailed(name, "initialize", new Error(`It needs ${needed}, which failed.`));
}

/** Draws the panel of `reports`, with any other properties given. */
function drawPanel(moduleStatusService: ModuleStatusService, props: Partial<IErrorPanelProps> = {}): void {
    const modules = new ModuleService(moduleStatusService).modules.value;
    const module = modules.find(({ name }) => name === "reports")!;
    mount(createElement(MemoryRouter, undefined, createElement(ErrorPanel, { error: module.error!, module, modules, onPoint: () => undefined, ...props })));
}

/** What a part of the panel says. */
function read(part: string): string | null | undefined {
    return document.querySelector(`.devtools-error-panel__${part}`)?.textContent;
}

describe("ErrorPanel", () => {
    it("says where the module failed, what was thrown, and the calls that led there", () => {
        const error = new TypeError("x is undefined");
        error.stack = "TypeError: x is undefined\n    at configure (reports.js:1:412)\n    at async load (loader.js:1:20)";

        drawPanel(createApp(error));

        expect(read("title")).toBe("reports failed in configure");
        expect(read("message")).toBe("TypeError: x is undefined");
        expect(read("stack")).toBe("at configure (reports.js:1:412)\nat async load (loader.js:1:20)");
    });

    it("shows the whole of a stack that doesn't open with the message", () => {
        const error = new TypeError("x is undefined");
        error.stack = "configure@reports.js:1:412\nload@loader.js:1:20";

        drawPanel(createApp(error));

        expect(read("message")).toBe("x is undefined");
        expect(read("stack")).toBe("configure@reports.js:1:412\nload@loader.js:1:20");
    });

    it("shows no stack when what was thrown has none", () => {
        drawPanel(createApp("offline"));

        expect(read("message")).toBe("offline");
        expect(read("stack")).toBeUndefined();
    });

    it("says that everything else carried on when no module needs it", () => {
        drawPanel(createApp());

        expect(read("effect")).toBe("No other module needs it, so everything else carried on.");
    });

    it("names the module that failed with it", () => {
        const moduleStatusService = createApp();
        addFailed(moduleStatusService, "charts", "reports");

        drawPanel(moduleStatusService);

        expect(read("effect")).toBe("charts needs it, so it failed too.");
    });

    it("names all that failed with it, those that need it through another included", () => {
        const moduleStatusService = createApp();
        addFailed(moduleStatusService, "charts", "reports");
        addFailed(moduleStatusService, "chart-export", "charts");
        addFailed(moduleStatusService, "report-list", "reports");

        drawPanel(moduleStatusService);

        expect(read("effect")).toBe("charts, chart-export and report-list need it, so they failed too.");
    });

    it("doesn't say that a module failed with it when that one loaded", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setArrived("charts", ["reports"]);
        moduleStatusService.setLoaded("charts");

        drawPanel(moduleStatusService);

        expect(read("effect")).toBe("charts needs it.");
    });

    it("shows the steps the module loaded in, between the stack and what its failure did", () => {
        drawPanel(createApp());

        const steps = document.querySelector(".devtools-load-steps")!;
        expect([...steps.children].map(({ textContent }) => textContent)).toEqual(["import Ran", "initialize Not used", "configureServices Not used", "configure Failed"]);
        expect(steps.previousElementSibling?.className).toBe("devtools-error-panel__stack");
        expect(steps.nextElementSibling?.className).toBe("devtools-error-panel__foot");
    });

    it("has no link or load steps on the module's own page", () => {
        drawPanel(createApp(), { isOpen: true });

        expect(read("title")).toBe("reports failed in configure");
        expect(document.querySelector("a")).toBeNull();
        expect(document.querySelector(".devtools-load-steps")).toBeNull();
    });

    it("links to the module's page, and points at it with the pointer or the focus", () => {
        const onPoint = vi.fn();
        drawPanel(createApp(), { onPoint });
        const panel = document.querySelector("#devtools-error__module-reports")!;
        const link = panel.querySelector("a")!;
        expect(link.getAttribute("href")).toBe("/devtools/reports");

        act(() => void panel.dispatchEvent(new MouseEvent("pointerover", { bubbles: true })));
        act(() => void panel.dispatchEvent(new MouseEvent("pointerout", { bubbles: true })));
        act(() => link.focus());
        act(() => link.blur());

        expect(onPoint.mock.calls).toEqual([["reports"], [undefined], ["reports"], [undefined]]);
    });
});
