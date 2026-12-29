import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { Details } from "../src/components/details";
import { ModuleService } from "../src/services/module";
import { NavigationService } from "../src/services/navigation";
import { IShrubService, ShrubService } from "../src/services/shrub";

import { createRouter } from "./create-router";

/** Defines the panel drawn for a test. */
interface IDrawnDetails {
    /** The service saying which module is pointed at. */
    readonly shrubService: ShrubService;

    /** What the panel says: the name, then each fact. */
    read: () => (string | null)[];
}

/** Draws the panel for a site of three modules: `button` loaded; `router` failed; and `bus` still loading. */
function drawDetails(): IDrawnDetails {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setLoading("button", "interface");
    moduleStatusService.setLoading("router", "routing");
    moduleStatusService.setLoading("bus", "events");
    moduleStatusService.setLoaded("button");
    moduleStatusService.setFailed("router", "import", new Error("offline"));
    const shrubService = new ShrubService(new ModuleService(moduleStatusService), new NavigationService(createRouter()));

    const services = createServices(registration => registration.registerInstance<IShrubService, ShrubService>(IShrubService, shrubService));
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(Details)));
    return { read: () => [...container.querySelectorAll("p, dd")].map(element => element.textContent), shrubService };
}

describe("Details", () => {
    it("tells of the site as a whole while no module is pointed at", () => {
        expect(drawDetails().read()).toEqual(["Workbench", "1 of 3 loaded", "All"]);
    });

    it("tells of the module pointed at, in its category's colour", () => {
        const { read, shrubService } = drawDetails();

        act(() => shrubService.pointAt("button"));

        expect(read()).toEqual(["button", "Loaded", "Interface"]);
        expect(document.querySelector("#workbench-details")!.classList).toContain("category--interface");
    });

    it("says where a module that hasn't loaded is", () => {
        const { read, shrubService } = drawDetails();

        act(() => shrubService.pointAt("bus"));
        expect(read()).toEqual(["bus", "Loading", "Events"]);

        act(() => shrubService.pointAt("router"));
        expect(read()).toEqual(["router", "Didn't load", "Routing"]);
    });
});
