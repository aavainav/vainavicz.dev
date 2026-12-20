import { act, createElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Project from "../src/components/project";
import { HighlightService, IHighlightService, IProjectService, IRunService, ProjectService, RunService } from "../src/services";

/** Draws the project route at `path`, with one project registered: atom.forms, with a two-line file, a run that prints two lines, and a preview of one paragraph. */
async function drawProject(path: string): Promise<HTMLElement> {
    const projectService = new ProjectService();
    projectService.registerProject({
        file: { name: "forms.project.ts", source: "export class FormsProject {\n}" },
        id: "forms",
        output: ["compiling", "ready"],
        preview: async () => ({ default: () => createElement("p", { id: "forms-preview" }, "drawn") }),
        title: "atom.forms"
    });

    const services = createServices(registration => {
        registration.registerInstance<IHighlightService, HighlightService>(IHighlightService, new HighlightService());
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, projectService);
        registration.registerInstance<IRunService, RunService>(IRunService, new RunService());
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

    it("asks to be run before it has, in both of the panel's tabs", async () => {
        const container = await drawProject("/project/forms");
        const body = (): string | null | undefined => container.querySelector("#workspace-panel__body")?.textContent;

        expect(body()).toBe("Press ▶ Run to run forms.project.ts.");
        act(() => container.querySelector<HTMLButtonElement>("#workspace-panel__preview")!.click());
        expect(body()).toBe("Run forms.project.ts to see what it draws.");
    });

    it("runs the project: prints its output, then shows what it draws", async () => {
        const container = await drawProject("/project/forms");

        act(() => container.querySelector<HTMLButtonElement>("#workspace-project__run")!.click());
        expect(container.querySelector("#workspace-project__run")?.hasAttribute("disabled")).toBe(true);

        await waitFor(() => container.querySelector("#forms-preview") !== null);
        act(() => container.querySelector<HTMLButtonElement>("#workspace-panel__output")!.click());

        const lines = [...container.querySelectorAll("#workspace-panel__body .panel__line")].map(line => line.textContent);
        expect(lines).toEqual(["> run forms.project.ts", "compiling", "ready"]);
    });

    it("draws not-found for an id no project has", async () => {
        const container = await drawProject("/project/nowhere");

        expect(container.querySelector("#workbench-not-found")?.textContent).toContain("/project/nowhere");
    });
});
