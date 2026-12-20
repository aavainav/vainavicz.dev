import { createElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Project from "../src/components/project";
import { HighlightService, IHighlightService, IProjectService, ProjectService } from "../src/services";

/** Draws the project route at `path`, with one project registered: atom.forms, with a two-line file. */
async function drawProject(path: string): Promise<HTMLElement> {
    const projectService = new ProjectService();
    projectService.registerProject({ file: { name: "forms.project.ts", source: "export class FormsProject {\n}" }, id: "forms", title: "atom.forms" });

    const services = createServices(registration => {
        registration.registerInstance<IHighlightService, HighlightService>(IHighlightService, new HighlightService());
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, projectService);
    });
    const router = createMemoryRouter([{ path: "/project/:id", Component: Project }], { initialEntries: [path] });
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(RouterProvider, { router })));
    await waitFor(() => container.querySelector("#workspace-project, #workbench-not-found") !== null);

    return container;
}

describe("Project", () => {
    it("opens the project's file: its name in the tab, its code in numbered lines", async () => {
        const container = await drawProject("/project/forms");

        expect(container.querySelector("#workspace-project__file")?.textContent).toBe("forms.project.ts");
        const lines = [...container.querySelectorAll("#workspace-code .code__line")];
        expect(lines.map(line => [line.querySelector(".code__number")?.textContent, line.querySelector(".code__text")?.textContent]))
            .toEqual([["1", "export class FormsProject {"], ["2", "}"]]);
    });

    it("draws not-found for an id no project has", async () => {
        const container = await drawProject("/project/nowhere");

        expect(container.querySelector("#workbench-not-found")?.textContent).toContain("/project/nowhere");
    });
});
