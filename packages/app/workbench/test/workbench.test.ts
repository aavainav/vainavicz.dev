import { createElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { IControlPanelService, ControlPanelService } from "@app/control-panel";
import { ServicesContext } from "@common/react";
import { createServices, fake, mount, waitFor } from "@common/testing";

import NotFound from "../src/components/not-found";
import Workbench from "../src/components/workbench";
import { IAreaService, IEventService, IPanelService, IServiceCatalogService, ISkyService, IStatusService, IThemeService, IWorkbenchArea, AreaService, EventService, NavigationService, PanelService, ServiceCatalogService, SkyService, StatusService, StorageService, ThemeService } from "../src/services";

/** Draws the workbench at `path` holding the areas given, with not-found as its catch-all, as the module registers it. */
async function drawWorkbench(path: string, ...areas: IWorkbenchArea[]): Promise<HTMLElement> {
    const areaService = new AreaService(fake(NavigationService, { registerChildRoute: vi.fn() }));
    areas.forEach(area => areaService.registerArea(area));

    const themeService = new ThemeService(new StorageService());
    const services = createServices(registration => {
        registration.registerInstance<IAreaService, AreaService>(IAreaService, areaService);
        registration.registerInstance<IControlPanelService, ControlPanelService>(IControlPanelService, new ControlPanelService());
        registration.register<IEventService, EventService>(IEventService, EventService);
        registration.registerInstance<IPanelService, PanelService>(IPanelService, new PanelService(new StorageService()));
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.registerInstance<ISkyService, SkyService>(ISkyService, new SkyService(themeService));
        registration.registerInstance<IStatusService, StatusService>(IStatusService, new StatusService());
        registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService);
    });
    const router = createMemoryRouter([{ path: "/", Component: Workbench, children: [{ path: "*", Component: NotFound }] }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workbench") !== null);

    return container;
}

describe("Workbench", () => {
    it("lists each area's links under its title, in menu order", async () => {
        const lazy = async () => ({});
        const container = await drawWorkbench("/",
            { name: "projects", menu: { items: [{ href: "/project/forms", title: "atom.forms" }, { href: "/project/site", title: "vainavicz.dev" }], order: 2, route: { path: "project/:id", lazy }, title: "Manifest" } },
            { name: "overview", menu: { items: [{ href: "/", title: "overview.md" }], order: 1, route: { index: true, lazy }, title: "Workspace" } });

        const sections = [...container.querySelectorAll("#workbench-explorer section")].map(section => [
            section.querySelector("h2")?.textContent,
            [...section.querySelectorAll("a")].map(link => [link.textContent, link.getAttribute("href")])
        ]);
        expect(sections).toEqual([
            ["Workspace", [["overview.md", "/"]]],
            ["Manifest", [["atom.forms", "/project/forms"], ["vainavicz.dev", "/project/site"]]]
        ]);
    });

    it("draws not-found inside the workbench for a path no area answers", async () => {
        const container = await drawWorkbench("/nowhere");

        expect(container.querySelector("#workbench-editor #workbench-not-found")?.textContent).toContain("/nowhere");
    });

    it("draws the panel and the status bar in a dock after the editor, the panel hidden until opened", async () => {
        const container = await drawWorkbench("/");

        expect(container.querySelector("#workbench-editor + #workbench-dock > #workbench-panel + #workbench-status")).not.toBeNull();
        expect(container.querySelector<HTMLElement>("#workbench-panel")?.hidden).toBe(true);
    });

    it("links to Adam's GitHub in the header, in a new tab", async () => {
        const container = await drawWorkbench("/");

        const link = container.querySelector("#workbench-header__github");
        expect(link?.getAttribute("href")).toBe("https://github.com/aavainav");
        expect(link?.getAttribute("target")).toBe("_blank");
    });
});
