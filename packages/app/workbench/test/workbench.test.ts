import { createElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, fake, mount, waitFor } from "@common/testing";

import NotFound from "../src/components/not-found";
import Workbench from "../src/components/workbench";
import { AreaService, IAreaService, IThemeService, IWorkbenchArea, NavigationService, StorageService, ThemeService } from "../src/services";

/** Draws the workbench at `path` holding the areas given, with not-found as its catch-all, as the module registers it. */
async function drawWorkbench(path: string, ...areas: IWorkbenchArea[]): Promise<HTMLElement> {
    const areaService = new AreaService(fake(NavigationService, { registerChildRoute: vi.fn() }));
    areas.forEach(area => areaService.registerArea(area));

    const services = createServices(registration => {
        registration.registerInstance<IAreaService, AreaService>(IAreaService, areaService);
        registration.registerInstance<IThemeService, ThemeService>(IThemeService, new ThemeService(new StorageService()));
    });
    const router = createMemoryRouter([{ path: "/", Component: Workbench, children: [{ path: "*", Component: NotFound }] }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workbench") !== null);

    return container;
}

describe("Workbench", () => {
    it("links each area from the explorer: its href, else its path, else / for an index route", async () => {
        const lazy = async () => ({});
        const container = await drawWorkbench("/",
            { name: "overview", menu: { order: 1, route: { index: true, lazy }, title: "README.md" } },
            { name: "projects", menu: { href: "/project/forms", order: 2, route: { path: "project/:id", lazy }, title: "projects" } },
            { name: "about", menu: { order: 3, route: { path: "about", lazy }, title: "about.md" } });

        const links = [...container.querySelectorAll("#workbench-explorer a")].map(link => [link.textContent, link.getAttribute("href")]);
        expect(links).toEqual([["README.md", "/"], ["projects", "/project/forms"], ["about.md", "/about"]]);
    });

    it("draws not-found inside the workbench for a path no area answers", async () => {
        const container = await drawWorkbench("/nowhere");

        expect(container.querySelector("#workbench-editor #workbench-not-found")?.textContent).toContain("/nowhere");
    });
});
