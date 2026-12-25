import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { EventEmitter } from "@common/event-emitter";
import { IModuleStatusService, ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { Panel } from "../src/components/panel";
import { IEventService, IPanelService, IServiceCatalogService, IServiceGraphService, IServicesViewService, EventService, PanelService, ServiceCatalogService, ServiceGraphService, ServicesViewService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** An event service logging the event given, as a module registers one, its detail what the event carried. */
function createEventService(changed: EventEmitter<string>): EventService {
    const eventService = new EventService();
    eventService.listen<string>("test-service", changed.event, value => value);
    return eventService;
}

/** Draws the panel over the panel service, event service and module status service given, a real catalog, a real graph service and a real view service, after `ChangeFirst`, which makes the change given; the catalog lists @shrub/core's three, the event service, the module status service, the panel's, its own, the graph's and the view's. */
function drawPanel(panelService: PanelService, eventService = new EventService(), change = (): void => undefined, moduleStatusService = new ModuleStatusService()): HTMLElement {
    const services = createServices(registration => {
        registration.registerInstance<IEventService, EventService>(IEventService, eventService);
        registration.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, moduleStatusService);
        registration.registerInstance<IPanelService, PanelService>(IPanelService, panelService);
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService);
        registration.register<IServicesViewService, ServicesViewService>(IServicesViewService, ServicesViewService);
    });

    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ChangeFirst, { change }), createElement(Panel))).container;
}

/** The panel drawn in the container given. */
function findPanel(container: HTMLElement): HTMLElement {
    return container.querySelector<HTMLElement>("#devtools-panel")!;
}

/** What the Events tab's rows say the events carried, top to bottom. */
function readDetails(container: HTMLElement): (string | null | undefined)[] {
    return [...container.querySelectorAll("#devtools-panel__events tbody tr")].map(row => row.lastElementChild?.textContent);
}

/** What the Modules tab's rows say of each module's status, top to bottom. */
function readStatuses(container: HTMLElement): (string | null | undefined)[] {
    return [...container.querySelectorAll("#devtools-panel__modules tbody tr")].map(row => row.children[1]?.textContent);
}

/** How many events the Events tab counts. */
function readEventCount(container: HTMLElement): string | null | undefined {
    return container.querySelector("#devtools-panel__tab-events .panel__count")?.textContent;
}

describe("Panel", () => {
    it("is hidden while closed, and draws no tab's contents", () => {
        const container = drawPanel(new PanelService());

        expect(findPanel(container).hidden).toBe(true);
        expect(container.querySelector("#devtools-panel__services")).toBeNull();
    });

    it("shows the Services tab open, with how many services there are, once opened", () => {
        const panelService = new PanelService();
        const container = drawPanel(panelService);

        act(() => panelService.open("services"));

        const tab = container.querySelector("#devtools-panel__tab-services");
        expect(findPanel(container).hidden).toBe(false);
        expect(tab?.getAttribute("aria-selected")).toBe("true");
        expect(tab?.querySelector(".panel__count")?.textContent).toBe("9");
        expect(container.querySelector("#devtools-panel__services table")).not.toBeNull();
    });

    it("shows the Events tab open, with how many events are logged, the newest first", () => {
        const changed = new EventEmitter<string>("test-changed");
        const eventService = createEventService(changed);
        void changed.emit("first");
        void changed.emit("second");
        const panelService = new PanelService();
        const container = drawPanel(panelService, eventService);

        act(() => panelService.open("events"));

        expect(container.querySelector("#devtools-panel__tab-events")?.getAttribute("aria-selected")).toBe("true");
        expect(readEventCount(container)).toBe("2");
        expect(container.querySelector("#devtools-panel__services")).toBeNull();
        expect(readDetails(container)).toEqual(["second", "first"]);
    });

    it("follows the log as events are logged, counting them while another tab is open", () => {
        const changed = new EventEmitter<string>("test-changed");
        const panelService = new PanelService();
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

    it("shows the Modules tab open, with how many modules there are, following their statuses", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setArrived("workbench", []);
        moduleStatusService.setLoaded("workbench");
        moduleStatusService.setLoading("workspace");
        const panelService = new PanelService();
        const container = drawPanel(panelService, new EventService(), undefined, moduleStatusService);

        act(() => panelService.open("modules"));
        expect(container.querySelector("#devtools-panel__tab-modules")?.getAttribute("aria-selected")).toBe("true");
        expect(container.querySelector("#devtools-panel__tab-modules .panel__count")?.textContent).toBe("2");
        expect(readStatuses(container)).toEqual(["● loaded", "◌ loading"]);

        act(() => moduleStatusService.setLoaded("workspace"));
        expect(readStatuses(container)).toEqual(["● loaded", "● loaded"]);
    });

    it("switches the Services tab between its table and its graph from the tab's tools", () => {
        const panelService = new PanelService();
        panelService.open("services");
        const container = drawPanel(panelService);

        act(() => container.querySelector<HTMLButtonElement>("#devtools-panel__view-graph")!.click());
        expect(container.querySelector("#devtools-panel__services #devtools-panel__graph")).not.toBeNull();
        expect(container.querySelector("#devtools-panel__services table")).toBeNull();

        act(() => container.querySelector<HTMLButtonElement>("#devtools-panel__view-table")!.click());
        expect(container.querySelector("#devtools-panel__services table")).not.toBeNull();
    });

    it("shows the tab opened after its first draw, before it listened", () => {
        const panelService = new PanelService();

        const container = drawPanel(panelService, new EventService(), () => panelService.open("services"));

        expect(findPanel(container).hidden).toBe(false);
        expect(container.querySelector("#devtools-panel__services")).not.toBeNull();
    });

    it("closes with its ×", () => {
        const panelService = new PanelService();
        panelService.open("services");
        const container = drawPanel(panelService);

        act(() => container.querySelector<HTMLButtonElement>("#devtools-panel__close")!.click());

        expect(panelService.tab).toBeUndefined();
        expect(findPanel(container).hidden).toBe(true);
    });
});
