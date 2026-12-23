import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Panel from "../src/components/panel";
import { IPanelService, IServiceCatalogService, IServiceGraphService, PanelService, ServiceCatalogService, ServiceGraphService, StorageService } from "../src/services";

/** Draws the panel over the panel service given, a real catalog and a real graph service; the catalog lists @shrub/core's three, the panel's, its own and the graph's. */
function drawPanel(panelService: PanelService): HTMLElement {
    const services = createServices(registration => {
        registration.registerInstance<IPanelService, PanelService>(IPanelService, panelService);
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService);
    });

    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(Panel))).container;
}

/** The panel drawn in the container given. */
function findPanel(container: HTMLElement): HTMLElement {
    return container.querySelector<HTMLElement>("#workbench-panel")!;
}

describe("Panel", () => {
    afterEach(() => sessionStorage.clear());

    it("is hidden while closed, and draws no tab's contents", () => {
        const container = drawPanel(new PanelService(new StorageService()));

        expect(findPanel(container).hidden).toBe(true);
        expect(container.querySelector("#workbench-panel__services")).toBeNull();
    });

    it("shows the Services tab open, with how many services there are, once opened", () => {
        const panelService = new PanelService(new StorageService());
        const container = drawPanel(panelService);

        act(() => panelService.open("services"));

        const tab = container.querySelector("#workbench-panel__tab-services");
        expect(findPanel(container).hidden).toBe(false);
        expect(tab?.getAttribute("aria-selected")).toBe("true");
        expect(tab?.querySelector(".panel__count")?.textContent).toBe("6");
        expect(container.querySelector("#workbench-panel__services table")).not.toBeNull();
    });

    it("switches the Services tab between its table and its graph, showing the legend with the graph", () => {
        const panelService = new PanelService(new StorageService());
        panelService.open("services");
        const container = drawPanel(panelService);
        const table = container.querySelector<HTMLButtonElement>("#workbench-panel__view-table");
        const graph = container.querySelector<HTMLButtonElement>("#workbench-panel__view-graph");
        const readPressed = (): (string | null | undefined)[] => [table?.getAttribute("aria-pressed"), graph?.getAttribute("aria-pressed")];

        expect(readPressed()).toEqual(["true", "false"]);
        expect(container.querySelector(".panel__legend")).toBeNull();

        act(() => graph?.click());
        expect(panelService.view).toBe("graph");
        expect(readPressed()).toEqual(["false", "true"]);
        expect(container.querySelector("#workbench-panel__services #workbench-panel__graph")).not.toBeNull();
        expect(container.querySelector("#workbench-panel__services table")).toBeNull();
        expect(container.querySelector(".panel__legend")?.textContent).toBe("● created · ○ not created");
        expect(container.querySelector(".panel__legend .panel__mark")?.textContent).toBe("●");

        act(() => table?.click());
        expect(panelService.view).toBe("table");
        expect(container.querySelector("#workbench-panel__services table")).not.toBeNull();
    });

    it("closes with its ×", () => {
        const panelService = new PanelService(new StorageService());
        panelService.open("services");
        const container = drawPanel(panelService);

        act(() => container.querySelector<HTMLButtonElement>("#workbench-panel__close")!.click());

        expect(panelService.tab).toBeUndefined();
        expect(findPanel(container).hidden).toBe(true);
    });
});
