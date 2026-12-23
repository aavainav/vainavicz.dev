import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { IControlPanelService, ControlPanelService } from "@app/control-panel";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { StatusBar } from "../src/components/status-bar";
import { IPanelService, IStatusService, PanelService, StatusService, StorageService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** The modules the site's bootstrappers ask about, in main.tsx's order. */
const names = ["project-atom-forms", "project-atom-workbench", "project-shrub-core", "project-vainavicz-dev"];

/** Draws the status bar over the status service given, on a page that loaded with the modules given switched off, asked about every module that can be switched, as the bootstrappers ask; after `ChangeFirst`, which makes the change given to the panel service. */
function drawStatusBar(statusService: StatusService, off: string[] = [], change: (panelService: IPanelService) => void = () => undefined): HTMLElement {
    localStorage.setItem("control-panel", JSON.stringify(off));
    const controlPanel = new ControlPanelService();
    names.forEach(name => controlPanel.ifOn(name, name));
    const panelService = new PanelService(new StorageService());
    const services = createServices(registration => {
        registration.registerInstance<IControlPanelService, ControlPanelService>(IControlPanelService, controlPanel);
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
    return [...container.querySelectorAll("#workbench-status .status-bar__entry")].map(entry => entry.textContent);
}

describe("StatusBar", () => {
    afterEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    it("shows the site's signal and the copyright, and no entries until a page sets them", () => {
        const container = drawStatusBar(new StatusService());

        expect(readSignal(container)).toBe("● All modules loaded");
        expect(container.querySelector(".status-bar__copyright")?.textContent).toBe(`© ${new Date().getFullYear()} Adam`);
        expect(toEntries(container)).toEqual([]);
    });

    it("says how many modules this page loaded, once one is switched off", () => {
        expect(readSignal(drawStatusBar(new StatusService(), ["project-atom-forms"]))).toBe("● 3 modules loaded");
        expect(readSignal(drawStatusBar(new StatusService(), ["project-atom-forms", "project-atom-workbench", "project-shrub-core"]))).toBe("● 1 module loaded");
    });

    it("passes over a name kept that no bootstrapper asks about", () => {
        expect(readSignal(drawStatusBar(new StatusService(), ["project-gone"]))).toBe("● All modules loaded");
    });

    it("opens and closes the panel's Services tab from its toggle", () => {
        const container = drawStatusBar(new StatusService());
        const toggle = container.querySelector<HTMLButtonElement>("#workbench-status__services")!;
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
        const events = container.querySelector<HTMLButtonElement>("#workbench-status__events")!;
        const services = container.querySelector<HTMLButtonElement>("#workbench-status__services")!;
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

    it("shows the panel's tab as opened after its first draw, before it listened", () => {
        const container = drawStatusBar(new StatusService(), [], panelService => panelService.open("events"));

        expect(container.querySelector("#workbench-status__events")?.getAttribute("aria-expanded")).toBe("true");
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
