import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { ServicesTools } from "../src/components/services-tools";
import { IServicesViewService, ServicesViewService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** Draws the tools over the view service given, after `ChangeFirst`, which makes the change given. */
function drawTools(servicesViewService: ServicesViewService, change = (): void => undefined): HTMLElement {
    const services = createServices(registration => registration.registerInstance<IServicesViewService, ServicesViewService>(IServicesViewService, servicesViewService));
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ChangeFirst, { change }), createElement(ServicesTools))).container;
}

/** Whether the switch's Table and Graph are pressed, in that order. */
function readPressed(container: HTMLElement): (string | null | undefined)[] {
    return ["#devtools-panel__view-table", "#devtools-panel__view-graph"].map(id => container.querySelector(id)?.getAttribute("aria-pressed"));
}

describe("ServicesTools", () => {
    it("presses Table, with no legend, until the view is set", () => {
        const container = drawTools(new ServicesViewService());

        expect(readPressed(container)).toEqual(["true", "false"]);
        expect(container.querySelector(".panel__legend")).toBeNull();
    });

    it("sets the view from the switch, showing the legend, its ● marked for the purple, while the graph is on show", () => {
        const servicesViewService = new ServicesViewService();
        const container = drawTools(servicesViewService);

        act(() => container.querySelector<HTMLButtonElement>("#devtools-panel__view-graph")!.click());
        expect(servicesViewService.view).toBe("graph");
        expect(readPressed(container)).toEqual(["false", "true"]);
        expect(container.querySelector(".panel__legend")?.textContent).toBe("● created · ○ not created");
        expect(container.querySelector(".panel__legend .panel__mark")?.textContent).toBe("●");

        act(() => container.querySelector<HTMLButtonElement>("#devtools-panel__view-table")!.click());
        expect(servicesViewService.view).toBe("table");
        expect(container.querySelector(".panel__legend")).toBeNull();
    });

    it("shows a view set after its first draw, before it listened", () => {
        const servicesViewService = new ServicesViewService();
        const container = drawTools(servicesViewService, () => servicesViewService.setView("graph"));

        expect(readPressed(container)).toEqual(["false", "true"]);
    });
});
