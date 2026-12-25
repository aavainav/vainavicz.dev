import { createElement, Fragment } from "react";
import type { ComponentType } from "react";
import type { DataRouter } from "react-router";
import { createMemoryRouter, RouterProvider } from "react-router";

import { IStatusService, StatusService } from "@app/devtools";
import { StorageService } from "@app/workbench";
import { IModuleStatusService, ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Overview from "../src/components/overview";
import Project from "../src/components/project";
import { IProject } from "../src/models/project";
import { IDraftService, IHighlightService, IProjectService, ITabService, DraftService, HighlightService, ProjectService, TabService } from "../src/services";
import { ChangeFirst } from "./change-first";

/** Defines a drawn workspace: the element it drew in, the services the test reaches its pages through, and the router it draws from. */
export interface IDrawnWorkspace {
    /** The element the workspace drew in. */
    readonly container: HTMLElement;
    /** The project service the pages follow, to register a project once they are drawn. */
    readonly projectService: ProjectService;
    /** The memory router it draws from, to move it to another page. */
    readonly router: DataRouter;
    /** The status service the open page sets its entries on. */
    readonly statusService: StatusService;
}

/** A page drawn just after `ChangeFirst`, which makes the change given after the page's first draw and before it listens. */
function withChangeFirst(page: ComponentType, change: () => void): ComponentType {
    return () => createElement(Fragment, undefined, createElement(ChangeFirst, { change }), createElement(page));
}

/** Draws the workspace's pages (the overview at `/`, a project at `/project/:id`) at `path`, over the real services, with the projects given registered; each page after `ChangeFirst`, which makes the change given to the project service. Its tabs and the visitor's edits are kept in session storage, which the test clears. */
export async function drawWorkspace(path: string, projects: IProject[], change: (projectService: ProjectService) => void = () => undefined): Promise<IDrawnWorkspace> {
    const projectService = new ProjectService();
    projects.forEach(project => projectService.registerProject(project));
    const statusService = new StatusService();
    const first = (): void => change(projectService);

    const services = createServices(registration => {
        registration.registerInstance<IDraftService, DraftService>(IDraftService, new DraftService(new StorageService()));
        registration.registerInstance<IHighlightService, HighlightService>(IHighlightService, new HighlightService());
        // no module loading, so the workbench's not-found draws as itself rather than its skeleton
        registration.registerInstance<IModuleStatusService, ModuleStatusService>(IModuleStatusService, new ModuleStatusService());
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, projectService);
        registration.registerInstance<IStatusService, StatusService>(IStatusService, statusService);
        registration.registerInstance<ITabService, TabService>(ITabService, new TabService(projectService, new StorageService()));
    });
    const router = createMemoryRouter([{ path: "/", Component: withChangeFirst(Overview, first) }, { path: "/project/:id", Component: withChangeFirst(Project, first) }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workspace-overview, #workspace-project, #workbench-not-found") !== null);

    return { container, projectService, router, statusService };
}
