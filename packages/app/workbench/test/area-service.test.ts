import { describe, expect, it, vi } from "vitest";

import { IWorkbenchArea, AreaService } from "../src/services";

/** An area at its own path, ordered when given an order. */
function createArea(name: string, order?: number): IWorkbenchArea {
    return { name, menu: { items: [], order, route: { path: name, load: async () => ({ default: () => null }) }, title: name } };
}

describe("AreaService", () => {
    it("answers the areas in menu order, unordered ones last in the order they came", () => {
        const areaService = new AreaService();
        areaService.registerArea(createArea("about"));
        areaService.registerArea(createArea("projects"));
        areaService.registerArea(createArea("overview", 1));

        expect(areaService.getAreas().map(area => area.name)).toEqual(["overview", "about", "projects"]);
    });

    it("raises every area, in menu order, as each registers", () => {
        const areaService = new AreaService();
        const changed = vi.fn<(areas: IWorkbenchArea[]) => void>();
        areaService.onChanged(changed);

        areaService.registerArea(createArea("about"));
        areaService.registerArea(createArea("overview", 1));

        expect(changed.mock.calls.map(([areas]) => areas.map(area => area.name))).toEqual([["about"], ["overview", "about"]]);
    });

    it("replaces an area's links, keeping its place and its route, and raises every area", () => {
        const areaService = new AreaService();
        const manifest = createArea("manifest", 2);
        areaService.registerArea(manifest);
        areaService.registerArea(createArea("workspace", 1));
        const changed = vi.fn<(areas: IWorkbenchArea[]) => void>();
        areaService.onChanged(changed);

        areaService.setMenuItems("manifest", [{ href: "/project/forms", title: "atom.forms" }]);

        const [, replaced] = areaService.getAreas();
        expect(replaced.menu.items).toEqual([{ href: "/project/forms", title: "atom.forms" }]);
        expect(replaced.menu.route).toBe(manifest.menu.route);
        expect(changed.mock.calls.map(([areas]) => areas.map(area => [area.name, area.menu.items.length]))).toEqual([[["workspace", 0], ["manifest", 1]]]);
    });

    it("refuses links for an area not registered", () => {
        expect(() => new AreaService().setMenuItems("manifest", [])).toThrow("No area named manifest is registered.");
    });

    it("rejects a second area with a name already taken", () => {
        const areaService = new AreaService();
        areaService.registerArea(createArea("overview"));

        expect(() => areaService.registerArea(createArea("overview"))).toThrow("An area named overview is already registered.");
    });

    it("rejects an area whose route has neither an index nor a path", () => {
        const area = createArea("nowhere");
        const routeless = { ...area, menu: { ...area.menu, route: { load: area.menu.route.load } } };

        expect(() => new AreaService().registerArea(routeless)).toThrow("A route needs an index or a path.");
    });
});
