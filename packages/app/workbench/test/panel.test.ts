import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Panel from "../src/components/panel";
import { IPanelService, IServiceCatalogService, PanelService, ServiceCatalogService, StorageService } from "../src/services";

/** Draws the panel over the panel service given and a real catalog, which lists @shrub/core's three, the panel's and its own. */
function drawPanel(panelService: PanelService): HTMLElement {
    const services = createServices(registration => {
        registration.registerInstance<IPanelService, PanelService>(IPanelService, panelService);
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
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
        expect(tab?.querySelector(".panel__count")?.textContent).toBe("5");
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
