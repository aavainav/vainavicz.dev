import { act, createElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";
import { IServiceCollection } from "@shrub/core";

import ServicesTable from "../src/components/services-table";
import { IPanelService, IServiceCatalogService, IStatusService, IStorageService, PanelService, ServiceCatalogService, StatusService, StorageService } from "../src/services";

/** A collection holding, after @shrub/core's own services, the catalog, storage, the status bar's service and the panel's, which takes storage. */
function createCollection(): IServiceCollection {
    return createServices(registration => {
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IStorageService, StorageService>(IStorageService, StorageService);
        registration.register<IStatusService, StatusService>(IStatusService, StatusService);
        registration.register<IPanelService, PanelService>(IPanelService, PanelService);
    });
}

/** Draws the table over the collection given. */
function drawTable(services: IServiceCollection): HTMLElement {
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ServicesTable))).container;
}

/** Whether the table marks each service made, by key. */
function readMade(container: HTMLElement): Record<string, boolean> {
    return Object.fromEntries([...container.querySelectorAll("tbody tr")].map(row => [row.firstElementChild?.textContent, !row.classList.contains("panel__row--unmade")]));
}

/** What each of the table's rows says, cell by cell. */
function readRows(container: HTMLElement): string[][] {
    return [...container.querySelectorAll("tbody tr")].map(row => [...row.querySelectorAll("td")].map(cell => cell.textContent ?? ""));
}

describe("ServicesTable", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("draws a row for each service, in the order registered: its key, its lifetime, what it takes, and whether it is made", () => {
        expect(readRows(drawTable(createCollection()))).toEqual([
            ["instantiation-service", "scoped", "—", "○ not yet"],
            ["service-collection", "scoped", "—", "● made"],
            ["options-service", "singleton", "—", "○ not yet"],
            ["workbench-service-catalog-service", "scoped", "service-collection", "● made"],
            ["workbench-storage-service", "singleton", "—", "○ not yet"],
            ["workbench-status-service", "singleton", "—", "○ not yet"],
            ["workbench-panel-service", "singleton", "workbench-storage-service", "○ not yet"]
        ]);
    });

    it("marks a service made within a second of shrub making it", () => {
        const services = createCollection();
        const container = drawTable(services);

        services.get<IPanelService>(IPanelService);
        expect(readMade(container)).toMatchObject({ "workbench-panel-service": false, "workbench-storage-service": false });

        act(() => vi.advanceTimersByTime(1000));
        expect(readMade(container)).toMatchObject({ "workbench-panel-service": true, "workbench-status-service": false, "workbench-storage-service": true });
    });

    it("says so when the services can't be read", () => {
        const services = createServices(registration => registration.registerInstance<IServiceCatalogService, IServiceCatalogService>(IServiceCatalogService, { getEntries: () => undefined }));
        const container = drawTable(services);

        expect(container.querySelector("#workbench-panel__unread")?.textContent).toBe("The services can't be read: @shrub/core keeps them in a way this panel doesn't know.");
        expect(container.querySelector("table")).toBeNull();
    });
});
