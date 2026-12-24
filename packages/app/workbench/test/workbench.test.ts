import { act, createElement, Fragment } from "react";
import { createMemoryRouter, useParams, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { IEventService, IPanelService, IServiceCatalogService, IStatusService, EventService, PanelService, ServiceCatalogService, StatusService } from "@app/devtools";
import { IModuleStatusService, ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Workbench from "../src/components/workbench";
import { IAreaService, ISkyService, IThemeService, IWorkbenchArea, AreaService, SkyService, StorageService, ThemeService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** The workspace's two areas, as it registers them: overview.md at `/`, and the manifest's projects at `project/:id`, each page saying what it shows. */
function createAreas(): IWorkbenchArea[] {
    return [
        { name: "manifest", menu: { items: [{ href: "/project/forms", title: "atom.forms" }, { href: "/project/site", title: "vainavicz.dev" }], order: 2, route: { path: "project/:id", load: async () => ({ default: () => createElement("p", { id: "test-page" }, `Project ${useParams().id}`) }) }, title: "Manifest" } },
        { name: "workspace", menu: { items: [{ href: "/", title: "overview.md" }], order: 1, route: { index: true, load: async () => ({ default: () => createElement("p", { id: "test-page" }, "Overview") }) }, title: "Workspace" } }
    ];
}

/** An area service with the areas given registered. */
function createAreaService(areas: IWorkbenchArea[] = []): AreaService {
    const areaService = new AreaService();
    areas.forEach(area => areaService.registerArea(area));
    return areaService;
}

/** Draws the workbench at `path` over the area service given, at every path as the module routes it, after `ChangeFirst`, which makes the change given. */
async function drawWorkbench(path: string, areaService = createAreaService(), change = (): void => undefined): Promise<HTMLElement> {
    const themeService = new ThemeService(new StorageService());
    const services = createServices(registration => {
        registration.registerInstance<IAreaService, AreaService>(IAreaService, areaService);
        registration.register<IEventService, EventService>(IEventService, EventService);
        registration.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, new ModuleStatusService());
        registration.registerInstance<IPanelService, PanelService>(IPanelService, new PanelService());
        registration.register<IServiceCatalogService, ServiceCatalogService>(IServiceCatalogService, ServiceCatalogService);
        registration.registerInstance<ISkyService, SkyService>(ISkyService, new SkyService(themeService));
        registration.registerInstance<IStatusService, StatusService>(IStatusService, new StatusService());
        registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService);
    });
    const router = createMemoryRouter([{ path: "/*", Component: () => createElement(Fragment, undefined, createElement(ChangeFirst, { change }), createElement(Workbench)) }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workbench") !== null);

    return container;
}

/** The explorer's sections: each one's heading, and its links' text and addresses. */
function readExplorer(container: HTMLElement): unknown[] {
    return [...container.querySelectorAll("#workbench-explorer section")].map(section => [
        section.querySelector("h2")?.textContent,
        [...section.querySelectorAll("a")].map(link => [link.textContent, link.getAttribute("href")])
    ]);
}

describe("Workbench", () => {
    it("lists each area's links under its title, in menu order", async () => {
        const container = await drawWorkbench("/", createAreaService(createAreas()));

        expect(readExplorer(container)).toEqual([
            ["Workspace", [["overview.md", "/"]]],
            ["Manifest", [["atom.forms", "/project/forms"], ["vainavicz.dev", "/project/site"]]]
        ]);
    });

    it.each([["/", "Overview"], ["/project/forms", "Project forms"]])("draws the page of the area whose route answers %s in the editor", async (path, text) => {
        const container = await drawWorkbench(path, createAreaService(createAreas()));
        await waitFor(() => container.querySelector("#workbench-editor #test-page") !== null);

        expect(container.querySelector("#test-page")?.textContent).toBe(text);
    });

    it("draws not-found inside the workbench for a path no area answers", async () => {
        const container = await drawWorkbench("/nowhere", createAreaService(createAreas()));

        expect(container.querySelector("#workbench-editor #workbench-not-found")?.textContent).toContain("/nowhere");
    });

    it("lists an area registered after it was drawn, and draws its page at its path from then on", async () => {
        const areaService = createAreaService();
        const container = await drawWorkbench("/project/forms", areaService);
        expect(container.querySelector("#workbench-editor #workbench-not-found")).not.toBeNull();

        act(() => createAreas().forEach(area => areaService.registerArea(area)));
        await waitFor(() => container.querySelector("#workbench-editor #test-page") !== null);

        expect(container.querySelector("#test-page")?.textContent).toBe("Project forms");
        expect(readExplorer(container).length).toBe(2);
    });

    it("lists an area registered after its first draw, before it listened", async () => {
        const areaService = createAreaService();
        const [manifest] = createAreas();
        const container = await drawWorkbench("/", areaService, () => areaService.registerArea(manifest));

        expect(container.querySelector("#workbench-explorer__manifest h2")?.textContent).toBe("Manifest");
    });

    it("draws the devtools' panel and status bar in the dock after the editor, the panel hidden until opened", async () => {
        const container = await drawWorkbench("/");

        expect(container.querySelector("#workbench-editor + #workbench-dock > #devtools-panel + #devtools-status")).not.toBeNull();
        expect(container.querySelector<HTMLElement>("#devtools-panel")?.hidden).toBe(true);
    });

    it("links to Adam's GitHub in the header, in a new tab", async () => {
        const container = await drawWorkbench("/");

        const link = container.querySelector("#workbench-header__github");
        expect(link?.getAttribute("href")).toBe("https://github.com/aavainav");
        expect(link?.getAttribute("target")).toBe("_blank");
    });
});
