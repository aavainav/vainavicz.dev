import { describe, expect, it, vi } from "vitest";

import { ModuleStatusService } from "../src";

describe("ModuleStatusService", () => {
    it("adds a module main.tsx lists as loading as its download begins, and raises the entries", () => {
        const moduleStatusService = new ModuleStatusService();
        const changed = vi.fn();
        moduleStatusService.entries.onChanged(changed);

        moduleStatusService.setLoading("workspace");

        expect(moduleStatusService.entries.value).toEqual([{ isListed: true, name: "workspace", status: "loading" }]);
        expect(changed.mock.calls).toEqual([[[{ isListed: true, name: "workspace", status: "loading" }]]]);
    });

    it("keeps the category a module is listed with once it has loaded", () => {
        const moduleStatusService = new ModuleStatusService();

        moduleStatusService.setLoading("devtools", "dev-tools");
        moduleStatusService.setLoaded("devtools");

        expect(moduleStatusService.entries.value).toEqual([{ category: "dev-tools", isListed: true, name: "devtools", status: "loaded" }]);
    });

    it("records a module's arrival, then that it loaded, each replacing its entry and raising the entries", () => {
        const moduleStatusService = new ModuleStatusService();
        const changed = vi.fn();
        moduleStatusService.entries.onChanged(changed);

        moduleStatusService.setLoading("project-atom-forms");
        moduleStatusService.setArrived("project-atom-forms", ["workspace"], 412, ["configure"]);
        moduleStatusService.setLoaded("project-atom-forms");

        const arrived = { arrivedAt: 412, dependencies: ["workspace"], isListed: true, lifecycleMethods: ["configure"], name: "project-atom-forms", status: "loading" };
        expect(moduleStatusService.entries.value).toEqual([{ ...arrived, status: "loaded" }]);
        expect(changed.mock.calls).toEqual([[[{ isListed: true, name: "project-atom-forms", status: "loading" }]], [[arrived]], [[{ ...arrived, status: "loaded" }]]]);
    });

    it("records a module's failure: the step, and the message and stack of what was thrown", () => {
        const moduleStatusService = new ModuleStatusService();
        const error = new Error("offline");

        moduleStatusService.setFailed("project-records-bot", "configure", error);

        expect(moduleStatusService.entries.value).toEqual([{ error: { message: "offline", stack: error.stack, step: "configure" }, name: "project-records-bot", status: "failed" }]);
    });

    it("puts what was thrown in words when it isn't an Error", () => {
        const moduleStatusService = new ModuleStatusService();

        moduleStatusService.setFailed("workspace", "import", "offline");

        expect(moduleStatusService.entries.value).toEqual([{ error: { message: "offline", step: "import" }, name: "workspace", status: "failed" }]);
    });

    it("keeps the modules in the order each was first heard of", () => {
        const moduleStatusService = new ModuleStatusService();

        moduleStatusService.setLoading("workspace");
        moduleStatusService.setArrived("devtools", []);
        moduleStatusService.setLoaded("workspace");

        expect(moduleStatusService.entries.value.map(entry => entry.name)).toEqual(["workspace", "devtools"]);
    });
});
