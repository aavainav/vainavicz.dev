import { act, createElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { EventEmitter } from "@common/event-emitter";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { Panel } from "../src/components/panel";
import { IEventService, IPanelService, IServiceCatalogService, IServiceGraphService, EventService, PanelService, ServiceCatalogService, ServiceGraphService, StorageService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** An event service logging the event given, as a module registers one, its detail what the event carried. */
function createEventService(changed: EventEmitter<string>): EventService {
    const eventService = new EventService();
    eventService.listen<string>("test-service", changed.event, value => value);
    return eventService;
}

/** Draws the panel over the panel service and event service given, a real catalog and a real graph service, after `ChangeFirst`, which makes the change given; the catalog lists @shrub/core's three, the event service, the panel's, its own and the graph's. */
function drawPanel(panelService: PanelService, eventService = new EventService(), change = (): void => undefined): HTMLElement {
    const services = createServices(registration => {
        registration.registerInstance<IEventService, EventService>(IEventService, eventService);
        registration.registerInstance<IPanelService, PanelService>(IPanelService, panelService);
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService);
    });

    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ChangeFirst, { change }), createElement(Panel))).container;
}

/** The panel drawn in the container given. */
function findPanel(container: HTMLElement): HTMLElement {
    return container.querySelector<HTMLElement>("#workbench-panel")!;
}

/** What the Events tab's rows say the events carried, top to bottom. */
function readDetails(container: HTMLElement): (string | null | undefined)[] {
    return [...container.querySelectorAll("#workbench-panel__events tbody tr")].map(row => row.lastElementChild?.textContent);
}

/** How many events the Events tab counts. */
function readEventCount(container: HTMLElement): string | null | undefined {
    return container.querySelector("#workbench-panel__tab-events .panel__count")?.textContent;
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
        expect(tab?.querySelector(".panel__count")?.textContent).toBe("7");
        expect(container.querySelector("#workbench-panel__services table")).not.toBeNull();
    });

    it("shows the Events tab open, with how many events are logged, the newest first", () => {
        const changed = new EventEmitter<string>("test-changed");
        const eventService = createEventService(changed);
        void changed.emit("first");
        void changed.emit("second");
        const panelService = new PanelService(new StorageService());
        const container = drawPanel(panelService, eventService);

        act(() => panelService.open("events"));

        expect(container.querySelector("#workbench-panel__tab-events")?.getAttribute("aria-selected")).toBe("true");
        expect(readEventCount(container)).toBe("2");
        expect(container.querySelector("#workbench-panel__services")).toBeNull();
        expect(readDetails(container)).toEqual(["second", "first"]);
    });

    it("follows the log as events are logged, counting them while another tab is open", () => {
        const changed = new EventEmitter<string>("test-changed");
        const panelService = new PanelService(new StorageService());
        panelService.open("services");
        const container = drawPanel(panelService, createEventService(changed));
        expect(readEventCount(container)).toBe("0");

        act(() => {
            void changed.emit("light");
        });
        expect(readEventCount(container)).toBe("1");

        act(() => panelService.open("events"));
        act(() => {
            void changed.emit("dark");
        });
        expect(readDetails(container)).toEqual(["dark", "light"]);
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

    it("shows the tab and view set after its first draw, before it listened", () => {
        const panelService = new PanelService(new StorageService());

        const container = drawPanel(panelService, new EventService(), () => {
            panelService.open("services");
            panelService.setView("graph");
        });

        expect(findPanel(container).hidden).toBe(false);
        expect(container.querySelector("#workbench-panel__view-graph")?.getAttribute("aria-pressed")).toBe("true");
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
