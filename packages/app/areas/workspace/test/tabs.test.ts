import { act, createElement } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { StorageService } from "@app/workbench";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import { Tabs } from "../src/components/tabs";
import { IProject } from "../src/models/project";
import { ITabService, ProjectService, TabService } from "../src/services";
import { ChangeFirst } from "./change-first";
import { drawWorkspace } from "./draw-workspace";

/** A project with an empty file, named after its id. */
function createProject(id: string): IProject {
    return { file: { name: `${id}.project.ts`, source: "" }, id, kind: "lib", note: "", preview: async () => ({ default: () => null }), title: id };
}

/** Two projects, forms and workbench. */
const projects = [createProject("forms"), createProject("workbench")];

/** The names on the strip's tabs, left to right. */
function toTabNames(container: HTMLElement): (string | null)[] {
    return [...container.querySelectorAll("#workspace-tabs .workspace__tab-link")].map(link => link.textContent);
}

/** The id of the strip's open tab. */
function toOpenTab(container: HTMLElement): string | undefined {
    return container.querySelector("#workspace-tabs .workspace__tab--open")?.id;
}

/** Clicks the × on a project's tab. */
function close(container: HTMLElement, projectId: string): void {
    act(() => container.querySelector<HTMLButtonElement>(`#workspace-tabs__${projectId} .workspace__tab-close`)!.click());
}

describe("Tabs", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("gives each project opened a tab after overview.md's, the one in the editor open", async () => {
        const { container, router } = await drawWorkspace("/project/forms", projects);

        await act(() => router.navigate("/project/workbench"));

        expect(toTabNames(container)).toEqual(["overview.md", "forms.project.ts", "workbench.project.ts"]);
        expect(toOpenTab(container)).toBe("workspace-tabs__workbench");
    });

    it("keeps the projects' tabs on the overview, with overview.md's open", async () => {
        const { container, router } = await drawWorkspace("/project/forms", projects);

        await act(() => router.navigate("/"));

        expect(toTabNames(container)).toEqual(["overview.md", "forms.project.ts"]);
        expect(toOpenTab(container)).toBe("workspace-tabs__overview");
    });

    it("closing the open tab opens the one to its left", async () => {
        const { container, router } = await drawWorkspace("/project/forms", projects);
        await act(() => router.navigate("/project/workbench"));

        close(container, "workbench");

        await waitFor(() => router.state.location.pathname === "/project/forms");
        expect(toTabNames(container)).toEqual(["overview.md", "forms.project.ts"]);
        expect(toOpenTab(container)).toBe("workspace-tabs__forms");
    });

    it("closing the last project's tab goes back to overview.md", async () => {
        const { container, router } = await drawWorkspace("/project/forms", projects);

        close(container, "forms");

        await waitFor(() => router.state.location.pathname === "/");
        expect(toTabNames(container)).toEqual(["overview.md"]);
        expect(toOpenTab(container)).toBe("workspace-tabs__overview");
    });

    it("closing a tab that isn't open leaves the editor where it is", async () => {
        const { container, router } = await drawWorkspace("/project/forms", projects);
        await act(() => router.navigate("/project/workbench"));

        close(container, "forms");

        expect(router.state.location.pathname).toBe("/project/workbench");
        expect(toTabNames(container)).toEqual(["overview.md", "workbench.project.ts"]);
    });

    it("shows a tab opened after its first draw, before it listened", () => {
        const projectService = new ProjectService();
        projects.forEach(project => projectService.registerProject(project));
        const tabService = new TabService(projectService, new StorageService());
        const services = createServices(registration => registration.registerInstance<ITabService, TabService>(ITabService, tabService));

        const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(MemoryRouter, null, createElement(ChangeFirst, { change: () => tabService.open("forms") }), createElement(Tabs))));

        expect(toTabNames(container)).toEqual(["overview.md", "forms.project.ts"]);
    });
});
