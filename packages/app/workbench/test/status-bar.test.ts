import { act, createElement } from "react";
import { describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import StatusBar from "../src/components/status-bar";
import { IStatusService, StatusService } from "../src/services";

/** Draws the status bar over the status service given. */
function drawStatusBar(statusService: StatusService): HTMLElement {
    const services = createServices(registration => {
        registration.registerInstance<IStatusService, StatusService>(IStatusService, statusService);
    });

    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(StatusBar))).container;
}

/** The entries the bar shows, left to right. */
function toEntries(container: HTMLElement): (string | null)[] {
    return [...container.querySelectorAll("#workbench-status .status-bar__entry")].map(entry => entry.textContent);
}

describe("StatusBar", () => {
    it("shows the site's signal and the copyright, and no entries until a page sets them", () => {
        const container = drawStatusBar(new StatusService());

        expect(container.querySelector(".status-bar__signal")?.textContent).toBe("● All systems nominal");
        expect(container.querySelector(".status-bar__copyright")?.textContent).toBe(`© ${new Date().getFullYear()} Adam`);
        expect(toEntries(container)).toEqual([]);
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
