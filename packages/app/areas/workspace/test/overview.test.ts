import { act } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { waitFor } from "@common/testing";

import { IProject, ProjectKind } from "../src/models/project";
import { drawWorkspace, IDrawnWorkspace } from "./draw-workspace";

/** A project with a one-line file, named after its id, and a note naming its title. */
function createProject(id: string, title: string, kind: ProjectKind, order: number): IProject {
    return {
        file: { name: `${id}.project.ts`, source: "export class Project {}" },
        id,
        kind,
        note: `What ${title} does.`,
        order,
        preview: async () => ({ default: () => null }),
        title
    };
}

/** atom.forms, first in the manifest. */
const atomForms = createProject("atom-forms", "atom.forms", "lib", 1);

/** atom.workbench, second in the manifest. */
const atomWorkbench = createProject("atom-workbench", "atom.workbench", "app", 2);

/** Draws the overview, with atom.workbench registered before atom.forms but ordered after it. */
async function drawOverview(): Promise<IDrawnWorkspace> {
    return drawWorkspace("/", [atomWorkbench, atomForms]);
}

/** The manifest's rows, as their numbers and names. */
function readManifest(container: HTMLElement): (string | null | undefined)[][] {
    return [...container.querySelectorAll("#workspace-overview__manifest .overview__project")].map(row => [row.querySelector(".overview__number")?.textContent, row.querySelector(".overview__name")?.textContent]);
}

describe("Overview", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("lists every project in the manifest, numbered in order, each with its note and linking to its file", async () => {
        const { container } = await drawOverview();

        const rows = [...container.querySelectorAll("#workspace-overview__manifest .overview__project")];
        expect(rows.map(row => [
            row.querySelector(".overview__number")?.textContent,
            row.querySelector(".overview__name")?.textContent,
            row.querySelector(".overview__note")?.textContent,
            row.querySelector(".overview__kind")?.textContent,
            row.getAttribute("href")
        ])).toEqual([
            ["01", "atom.forms", "What atom.forms does.", "lib →", "/project/atom-forms"],
            ["02", "atom.workbench", "What atom.workbench does.", "app →", "/project/atom-workbench"]
        ]);
    });

    it("draws each project as a moon on a ring of its own round the workspace, named and numbered in order", async () => {
        const { container } = await drawOverview();

        const names = [...container.querySelectorAll(".overview__drawing .overview__label--ink")].map(label => label.textContent);
        expect(names).toEqual(["01 atom.forms", "02 atom.workbench"]);
        expect(container.querySelectorAll(".overview__drawing .overview__moon")).toHaveLength(2);
        const rings = [...container.querySelectorAll(".overview__drawing .overview__ring")].map(ring => ring.getAttribute("rx"));
        expect(rings).toEqual(["44", "140"]);
    });

    it("lists a project that registers after the overview was drawn, in the manifest and the drawing, in order", async () => {
        const { container, projectService } = await drawWorkspace("/", [atomWorkbench]);
        expect(readManifest(container)).toEqual([["01", "atom.workbench"]]);

        act(() => projectService.registerProject(atomForms));

        expect(readManifest(container)).toEqual([["01", "atom.forms"], ["02", "atom.workbench"]]);
        expect(container.querySelectorAll(".overview__drawing .overview__moon")).toHaveLength(2);
    });

    it("lists a project registered after its first draw, before it listened", async () => {
        const { container } = await drawWorkspace("/", [atomWorkbench], projectService => projectService.registerProject(atomForms));

        expect(readManifest(container)).toEqual([["01", "atom.forms"], ["02", "atom.workbench"]]);
    });

    it("lists the stack the site is written in, numbered, each with what it does with it", async () => {
        const { container } = await drawOverview();

        const rows = [...container.querySelectorAll("#workspace-overview__stack .overview__tool")];
        expect(rows.map(row => [row.querySelector(".overview__number")?.textContent, row.querySelector(".overview__name")?.textContent])).toEqual([
            ["01", "TypeScript"],
            ["02", "React"]
        ]);
        expect(rows.every(row => row.querySelector(".overview__note")?.textContent)).toBe(true);
    });

    it("names overview.md in the status bar", async () => {
        const { statusService } = await drawOverview();

        expect(statusService.entries).toEqual(["overview.md", "Markdown"]);
    });

    it("opens a project's file from the manifest", async () => {
        const { container } = await drawOverview();

        act(() => container.querySelector<HTMLAnchorElement>(".overview__project")!.click());

        await waitFor(() => container.querySelector("#workspace-project") !== null);
        expect(container.querySelector("#workspace-tabs__atom-forms .workspace__tab-link")?.textContent).toBe("atom-forms.project.ts");
    });
});
