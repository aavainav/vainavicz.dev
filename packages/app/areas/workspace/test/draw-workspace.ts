import { createElement } from "react";
import type { DataRouter } from "react-router";
import { createMemoryRouter, RouterProvider } from "react-router";

import { StorageService } from "@app/workbench";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Overview from "../src/components/overview";
import Project from "../src/components/project";
import { IProject } from "../src/models/project";
import { HighlightService, IHighlightService, IProjectService, IRunService, ITabService, ProjectService, RunService, TabService } from "../src/services";

/** Defines a drawn workspace: the element it drew in, and the router it draws from. */
export interface IDrawnWorkspace {
    /** The element the workspace drew in. */
    readonly container: HTMLElement;
    /** The memory router it draws from, to move it to another page. */
    readonly router: DataRouter;
}

/** Draws the workspace's pages (the overview at `/`, a project at `/project/:id`) at `path`, over the real services, with the projects given registered. Its tabs are kept in session storage, which the test clears. */
export async function drawWorkspace(path: string, projects: IProject[]): Promise<IDrawnWorkspace> {
    const projectService = new ProjectService();
    projects.forEach(project => projectService.registerProject(project));

    const services = createServices(registration => {
        registration.registerInstance<IHighlightService, HighlightService>(IHighlightService, new HighlightService());
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, projectService);
        registration.registerInstance<IRunService, RunService>(IRunService, new RunService());
        registration.registerInstance<ITabService, TabService>(ITabService, new TabService(projectService, new StorageService()));
    });
    const router = createMemoryRouter([{ path: "/", Component: Overview }, { path: "/project/:id", Component: Project }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workspace-overview, #workspace-project, #workbench-not-found") !== null);

    return { container, router };
}
