import { afterEach, describe, expect, it, vi } from "vitest";

import { StorageService } from "@app/workbench";

import { IProject } from "../src/models/project";
import { ProjectService, TabService } from "../src/services";

/** A tab service over projects with the ids given, each with an empty file. */
function createTabService(...ids: string[]): TabService {
    const projectService = new ProjectService();
    ids.forEach(id => projectService.registerProject({
        file: { name: `${id}.project.ts`, source: "" },
        id,
        kind: "lib",
        output: [],
        preview: async () => ({ default: () => null }),
        title: id
    }));

    return new TabService(projectService, new StorageService());
}

/** The ids of the projects given, in order. */
function toIds(projects: IProject[]): string[] {
    return projects.map(project => project.id);
}

describe("TabService", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("opens a tab for each project in the order they open, and keeps a project's place when it opens again", () => {
        const tabService = createTabService("forms", "workbench");

        tabService.open("workbench");
        tabService.open("forms");
        tabService.open("workbench");

        expect(toIds(tabService.projects)).toEqual(["workbench", "forms"]);
    });

    it("closes a project's tab", () => {
        const tabService = createTabService("forms", "workbench");
        tabService.open("forms");
        tabService.open("workbench");

        tabService.close("forms");

        expect(toIds(tabService.projects)).toEqual(["workbench"]);
    });

    it("raises the projects in tabs with each change", () => {
        const tabService = createTabService("forms");
        const changed = vi.fn<(projects: IProject[]) => void>();
        tabService.onChanged(changed);

        tabService.open("forms");
        tabService.close("forms");

        expect(changed.mock.calls.map(([projects]) => toIds(projects))).toEqual([["forms"], []]);
    });

    it("keeps the tabs for the session, so the next page load starts with them", () => {
        createTabService("forms", "workbench").open("workbench");

        expect(toIds(createTabService("forms", "workbench").projects)).toEqual(["workbench"]);
    });

    it("passes over a kept id no project has now, and a kept value that isn't a list of ids", () => {
        const storageService = new StorageService();
        storageService.set("session", "tabs", ["workbench", "gone", "forms"]);
        expect(toIds(createTabService("forms", "workbench").projects)).toEqual(["workbench", "forms"]);

        storageService.set("session", "tabs", "forms");
        expect(createTabService("forms").projects).toEqual([]);
    });
});
