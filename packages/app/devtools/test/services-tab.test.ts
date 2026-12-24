import { act, createElement } from "react";
import { IServiceCollection } from "@shrub/core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { ServicesTab } from "../src/components/services-tab";
import { IPanelService, IServiceCatalogService, IServiceGraphService, IServicesViewService, IStatusService, PanelService, ServiceCatalogService, ServiceGraphService, ServicesViewService, StatusService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** A collection holding, after @shrub/core's own services, the catalog, the graph's layout, the view, the status bar's service and the panel's. */
function createCollection(): IServiceCollection {
    return createServices(registration => {
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService);
        registration.register<IServicesViewService, ServicesViewService>(IServicesViewService, ServicesViewService);
        registration.register<IStatusService, StatusService>(IStatusService, StatusService);
        registration.register<IPanelService, PanelService>(IPanelService, PanelService);
    });
}

/** Draws the tab over the collection given, after `ChangeFirst`, which makes the change given. */
function drawTab(services: IServiceCollection, change = (): void => undefined): HTMLElement {
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ChangeFirst, { change }), createElement(ServicesTab))).container;
}

/** Whether the table marks each service created, by key. */
function readCreated(container: HTMLElement): Record<string, boolean> {
    return Object.fromEntries([...container.querySelectorAll("tbody tr")].map(row => [row.firstElementChild?.textContent, !row.classList.contains("panel__row--uncreated")]));
}

describe("ServicesTab", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("shows the catalog's services as a table, and as a graph once the view is set to it", () => {
        const services = createCollection();
        const container = drawTab(services);
        expect(container.querySelectorAll("tbody tr")).toHaveLength(8);
        expect(container.querySelector("#devtools-panel__graph")).toBeNull();

        act(() => services.get<IServicesViewService>(IServicesViewService).setView("graph"));
        expect(container.querySelectorAll("[id^='devtools-panel__service-']")).toHaveLength(8);
        expect(container.querySelector("table")).toBeNull();
    });

    it("shows a view set after its first draw, before it listened", () => {
        const services = createCollection();
        const container = drawTab(services, () => services.get<IServicesViewService>(IServicesViewService).setView("graph"));

        expect(container.querySelector("#devtools-panel__graph")).not.toBeNull();
    });

    it("marks a service created within a second of shrub creating it", () => {
        const services = createCollection();
        const container = drawTab(services);

        services.get<IPanelService>(IPanelService);
        expect(readCreated(container)).toMatchObject({ "devtools-panel-service": false });

        act(() => vi.advanceTimersByTime(1000));
        expect(readCreated(container)).toMatchObject({ "devtools-panel-service": true, "devtools-status-service": false });
    });

    it("says so when the services can't be read, drawing neither view", () => {
        const services = createServices(registration => {
            registration.registerInstance<IServiceCatalogService, IServiceCatalogService>(IServiceCatalogService, { getEntries: () => undefined });
            registration.register<IServicesViewService, ServicesViewService>(IServicesViewService, ServicesViewService);
        });
        const container = drawTab(services);

        expect(container.querySelector("#devtools-panel__unread")?.textContent).toBe("The services can't be read: @shrub/core keeps them in a way this panel doesn't know.");
        expect(container.querySelector("table")).toBeNull();
        expect(container.querySelector("#devtools-panel__graph")).toBeNull();
    });
});
