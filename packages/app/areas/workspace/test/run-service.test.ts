import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { IProject } from "../src/models/project";
import { RunService } from "../src/services";

/** A project whose run prints two lines. */
const project: IProject = {
    file: { name: "forms.project.ts", source: "" },
    id: "forms",
    kind: "lib",
    output: ["compiling", "ready"],
    preview: async () => ({ default: () => null }),
    title: "atom.forms"
};

describe("RunService", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("prints a project's output a line at a time, then finishes", () => {
        const runService = new RunService();

        runService.run(project);
        expect(runService.getRun("forms")).toEqual({ lines: [], projectId: "forms", status: "running" });

        vi.advanceTimersByTime(120);
        expect(runService.getRun("forms")).toEqual({ lines: ["compiling"], projectId: "forms", status: "running" });

        vi.advanceTimersByTime(120);
        expect(runService.getRun("forms")).toEqual({ lines: ["compiling", "ready"], projectId: "forms", status: "done" });
    });

    it("raises each change: the start, then every line", () => {
        const runService = new RunService();
        const changed = vi.fn();
        runService.onChanged(changed);

        runService.run(project);
        vi.runAllTimers();

        expect(changed.mock.calls.map(([run]) => run.lines.length)).toEqual([0, 1, 2]);
    });

    it("starts a run already going over, without leaving its timer behind", () => {
        const runService = new RunService();
        runService.run(project);
        vi.advanceTimersByTime(120);

        runService.run(project);

        expect(runService.getRun("forms")?.lines).toEqual([]);
        expect(vi.getTimerCount()).toBe(1);
    });

    it("answers undefined for a project that has not run", () => {
        expect(new RunService().getRun("forms")).toBeUndefined();
    });
});
