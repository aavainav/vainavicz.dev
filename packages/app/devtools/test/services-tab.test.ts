import { act, createElement } from "react";
import { IServiceCollection } from "@shrub/core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { ServicesTab } from "../src/components/services-tab";
import { IPanelService, IServiceCatalogService, IServiceGraphService, IStatusService, PanelService, ServiceCatalogService, ServiceGraphService, ServicesView, StatusService } from "../src/services";

/** A collection holding, after @shrub/core's own services, the catalog, the graph's layout, the status bar's service and the panel's. */
function createCollection(): IServiceCollection {
    return createServices(registration => {
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService);
        registration.register<IStatusService, StatusService>(IStatusService, StatusService);
        registration.register<IPanelService, PanelService>(IPanelService, PanelService);
    });
}

/** Draws the tab, showing the view given, over the collection given. */
function drawTab(services: IServiceCollection, view: ServicesView): HTMLElement {
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ServicesTab, { view }))).container;
}

/** Whether the table marks each service created, by key. */
function readCreated(container: HTMLElement): Record<string, boolean> {
    return Object.fromEntries([...container.querySelectorAll("tbody tr")].map(row => [row.firstElementChild?.textContent, !row.classList.contains("panel__row--uncreated")]));
}

describe("ServicesTab", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("shows the catalog's services as the view given: a table, or a graph", () => {
        const table = drawTab(createCollection(), "table");
        expect(table.querySelectorAll("tbody tr")).toHaveLength(7);
        expect(table.querySelector("#devtools-panel__graph")).toBeNull();

        const graph = drawTab(createCollection(), "graph");
        expect(graph.querySelectorAll("[id^='devtools-panel__service-']")).toHaveLength(7);
        expect(graph.querySelector("table")).toBeNull();
    });

    it("marks a service created within a second of shrub creating it", () => {
        const services = createCollection();
        const container = drawTab(services, "table");

        services.get<IPanelService>(IPanelService);
        expect(readCreated(container)).toMatchObject({ "devtools-panel-service": false });

        act(() => vi.advanceTimersByTime(1000));
        expect(readCreated(container)).toMatchObject({ "devtools-panel-service": true, "devtools-status-service": false });
    });

    it("says so when the services can't be read, drawing neither view", () => {
        const services = createServices(registration => registration.registerInstance<IServiceCatalogService, IServiceCatalogService>(IServiceCatalogService, { getEntries: () => undefined }));
        const container = drawTab(services, "table");

        expect(container.querySelector("#devtools-panel__unread")?.textContent).toBe("The services can't be read: @shrub/core keeps them in a way this panel doesn't know.");
        expect(container.querySelector("table")).toBeNull();
        expect(container.querySelector("#devtools-panel__graph")).toBeNull();
    });
});
