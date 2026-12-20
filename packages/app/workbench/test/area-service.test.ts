import { describe, expect, it, vi } from "vitest";
import { fake } from "@common/testing";

import { AreaService, IWorkbenchArea, NavigationService } from "../src/services";

/** An area at its own path, ordered when given an order. */
function createArea(name: string, order?: number): IWorkbenchArea {
    return { name, menu: { items: [], order, route: { path: name, lazy: async () => ({}) }, title: name } };
}

/** The area service, over a navigation service that only records the routes it is handed. */
function createAreaService(): { areaService: AreaService; navigationService: NavigationService } {
    const navigationService = fake(NavigationService, { registerChildRoute: vi.fn() });
    return { areaService: new AreaService(navigationService), navigationService };
}

describe("AreaService", () => {
    it("answers the areas in menu order, unordered ones last in the order they came", () => {
        const { areaService } = createAreaService();
        areaService.registerArea(createArea("about"));
        areaService.registerArea(createArea("projects"));
        areaService.registerArea(createArea("overview", 1));

        expect(areaService.getAreas().map(area => area.name)).toEqual(["overview", "about", "projects"]);
    });

    it("registers an area's route as a child of the workbench route", () => {
        const { areaService, navigationService } = createAreaService();
        const area = createArea("overview");

        areaService.registerArea(area);

        expect(navigationService.registerChildRoute).toHaveBeenCalledWith("workbench", area.menu.route);
    });

    it("rejects a second area with a name already taken", () => {
        const { areaService } = createAreaService();
        areaService.registerArea(createArea("overview"));

        expect(() => areaService.registerArea(createArea("overview"))).toThrow("An area named overview is already registered.");
    });
});
