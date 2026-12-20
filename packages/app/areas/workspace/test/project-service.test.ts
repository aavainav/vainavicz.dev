import { describe, expect, it } from "vitest";

import { IProject } from "../src/models/project";
import { ProjectService } from "../src/services";

/** A project with an empty file, ordered when given an order. */
function createProject(id: string, order?: number): IProject {
    return { file: { name: `${id}.project.ts`, source: "" }, id, kind: "lib", order, output: [], preview: async () => ({ default: () => null }), title: id };
}

describe("ProjectService", () => {
    it("answers the projects in manifest order, unordered ones last in the order they came", () => {
        const projectService = new ProjectService();
        projectService.registerProject(createProject("site"));
        projectService.registerProject(createProject("workbench"));
        projectService.registerProject(createProject("forms", 1));

        expect(projectService.getProjects().map(project => project.id)).toEqual(["forms", "site", "workbench"]);
    });

    it("finds a project by its id, and answers undefined for an id no project has", () => {
        const projectService = new ProjectService();
        projectService.registerProject(createProject("forms"));

        expect(projectService.getProject("forms")?.id).toBe("forms");
        expect(projectService.getProject("nowhere")).toBeUndefined();
    });

    it("rejects a second project with an id already taken", () => {
        const projectService = new ProjectService();
        projectService.registerProject(createProject("forms"));

        expect(() => projectService.registerProject(createProject("forms"))).toThrow("A project with the id forms is already registered.");
    });
});
