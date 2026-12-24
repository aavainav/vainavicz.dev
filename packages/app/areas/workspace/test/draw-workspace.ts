import { createElement } from "react";
import type { DataRouter } from "react-router";
import { createMemoryRouter, RouterProvider } from "react-router";

import { IStatusService, StatusService } from "@app/devtools";
import { StorageService } from "@app/workbench";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Overview from "../src/components/overview";
import Project from "../src/components/project";
import { IProject } from "../src/models/project";
import { IDraftService, IHighlightService, IProjectService, ITabService, DraftService, HighlightService, ProjectService, TabService } from "../src/services";

/** Defines a drawn workspace: the element it drew in, the router it draws from, and the status service its pages tell what the status bar shows. */
export interface IDrawnWorkspace {
    /** The element the workspace drew in. */
    readonly container: HTMLElement;
    /** The memory router it draws from, to move it to another page. */
    readonly router: DataRouter;
    /** The status service the open page sets its entries on. */
    readonly statusService: StatusService;
}

/** Draws the workspace's pages (the overview at `/`, a project at `/project/:id`) at `path`, over the real services, with the projects given registered. Its tabs and the visitor's edits are kept in session storage, which the test clears. */
export async function drawWorkspace(path: string, projects: IProject[]): Promise<IDrawnWorkspace> {
    const projectService = new ProjectService();
    projects.forEach(project => projectService.registerProject(project));
    const statusService = new StatusService();

    const services = createServices(registration => {
        registration.registerInstance<IDraftService, DraftService>(IDraftService, new DraftService(new StorageService()));
        registration.registerInstance<IHighlightService, HighlightService>(IHighlightService, new HighlightService());
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, projectService);
        registration.registerInstance<IStatusService, StatusService>(IStatusService, statusService);
        registration.registerInstance<ITabService, TabService>(ITabService, new TabService(projectService, new StorageService()));
    });
    const router = createMemoryRouter([{ path: "/", Component: Overview }, { path: "/project/:id", Component: Project }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workspace-overview, #workspace-project, #workbench-not-found") !== null);

    return { container, router, statusService };
}
