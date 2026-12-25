import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { IModuleStatusService, ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { StatusBar } from "../src/components/status-bar";
import { IPanelService, IStatusService, PanelService, StatusService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** Draws the status bar over the status service and the module status service given, after `ChangeFirst`, which makes the change given to the panel service. */
function drawStatusBar(statusService: StatusService, moduleStatusService = new ModuleStatusService(), change: (panelService: IPanelService) => void = () => undefined): HTMLElement {
    const panelService = new PanelService();
    const services = createServices(registration => {
        registration.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, moduleStatusService);
        registration.registerInstance<IPanelService, PanelService>(IPanelService, panelService);
        registration.registerInstance<IStatusService, StatusService>(IStatusService, statusService);
    });

    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ChangeFirst, { change: () => change(panelService) }), createElement(StatusBar))).container;
}

/** What the signal says. */
function readSignal(container: HTMLElement): string | null | undefined {
    return container.querySelector(".status-bar__signal")?.textContent;
}

/** The entries the bar shows, left to right. */
function toEntries(container: HTMLElement): (string | null)[] {
    return [...container.querySelectorAll("#devtools-status .status-bar__entry")].map(entry => entry.textContent);
}

describe("StatusBar", () => {
    it("shows the site's signal and the copyright, and no entries until a page sets them", () => {
        const container = drawStatusBar(new StatusService());

        expect(readSignal(container)).toBe("● All modules loaded");
        expect(container.querySelector(".status-bar__copyright")?.textContent).toBe(`© ${new Date().getFullYear()} Adam`);
        expect(toEntries(container)).toEqual([]);
    });

    it("says every module loaded once each has", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setLoaded("devtools");
        moduleStatusService.setLoaded("workspace");

        expect(readSignal(drawStatusBar(new StatusService(), moduleStatusService))).toBe("● All modules loaded");
    });

    it("says the modules are loading while any is", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setLoaded("devtools");
        moduleStatusService.setLoading("workspace");

        expect(readSignal(drawStatusBar(new StatusService(), moduleStatusService))).toBe("◌ Loading modules");
    });

    it("follows the modules' statuses, counting those that failed in the error colour", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setLoading("workspace");
        moduleStatusService.setLoading("project-tools");
        const signal = drawStatusBar(new StatusService(), moduleStatusService).querySelector(".status-bar__signal")!;
        expect(signal.textContent).toBe("◌ Loading modules");
        expect(signal.classList.contains("status-bar__signal--failed")).toBe(false);

        act(() => moduleStatusService.setFailed("workspace", "import", new Error("Failed to fetch")));
        expect(signal.textContent).toBe("✕ 1 module failed");
        expect(signal.classList.contains("status-bar__signal--failed")).toBe(true);

        act(() => moduleStatusService.setFailed("project-tools", "import", new Error("It needs workspace, which failed.")));
        expect(signal.textContent).toBe("✕ 2 modules failed");
    });

    it("shows a module failed after its first draw, before it listened", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setLoading("workspace");
        const container = drawStatusBar(new StatusService(), moduleStatusService, () => moduleStatusService.setFailed("workspace", "import", new Error("Failed to fetch")));

        expect(readSignal(container)).toBe("✕ 1 module failed");
    });

    it("opens and closes the panel's Services tab from its toggle", () => {
        const container = drawStatusBar(new StatusService());
        const toggle = container.querySelector<HTMLButtonElement>("#devtools-status__services")!;
        expect(toggle.getAttribute("aria-expanded")).toBe("false");
        expect(toggle.textContent).toBe("▴ Services");

        act(() => toggle.click());
        expect(toggle.getAttribute("aria-expanded")).toBe("true");
        expect(toggle.textContent).toBe("▾ Services");

        act(() => toggle.click());
        expect(toggle.getAttribute("aria-expanded")).toBe("false");
    });

    it("opens the panel's Events tab from its own toggle, and moves between the tabs from theirs", () => {
        const container = drawStatusBar(new StatusService());
        const events = container.querySelector<HTMLButtonElement>("#devtools-status__events")!;
        const services = container.querySelector<HTMLButtonElement>("#devtools-status__services")!;
        const readExpanded = (): (string | null)[] => [services.getAttribute("aria-expanded"), events.getAttribute("aria-expanded")];
        expect(events.textContent).toBe("▴ Events");

        act(() => events.click());
        expect(readExpanded()).toEqual(["false", "true"]);
        expect(events.textContent).toBe("▾ Events");

        act(() => services.click());
        expect(readExpanded()).toEqual(["true", "false"]);
        expect(events.textContent).toBe("▴ Events");

        act(() => services.click());
        expect(readExpanded()).toEqual(["false", "false"]);
    });

    it("opens the panel's Modules tab from its own toggle", () => {
        const container = drawStatusBar(new StatusService());
        const modules = container.querySelector<HTMLButtonElement>("#devtools-status__modules")!;
        expect(modules.textContent).toBe("▴ Modules");

        act(() => modules.click());
        expect(modules.getAttribute("aria-expanded")).toBe("true");
        expect(modules.textContent).toBe("▾ Modules");
        expect(container.querySelector("#devtools-status__events")?.getAttribute("aria-expanded")).toBe("false");
    });

    it("shows the panel's tab as opened after its first draw, before it listened", () => {
        const container = drawStatusBar(new StatusService(), new ModuleStatusService(), panelService => panelService.open("events"));

        expect(container.querySelector("#devtools-status__events")?.getAttribute("aria-expanded")).toBe("true");
    });

    it("shows the entries a page set before it was drawn", () => {
        const statusService = new StatusService();
        statusService.setEntries(["overview.md", "Markdown"]);

        expect(toEntries(drawStatusBar(statusService))).toEqual(["overview.md", "Markdown"]);
    });

    it("follows the entries as pages set them", () => {
        const statusService = new StatusService();
        const container = drawStatusBar(statusService);

        act(() => statusService.setEntries(["forms.project.ts", "12 lines · TypeScript"]));
        expect(toEntries(container)).toEqual(["forms.project.ts", "12 lines · TypeScript"]);

        act(() => statusService.setEntries([]));
        expect(toEntries(container)).toEqual([]);
    });
});
