import { describe, expect, it, vi } from "vitest";

import { ModuleStatusService } from "../src";

/** The record of modules that have arrived, from the names of what each needs. */
function createStatuses(modules: Readonly<Record<string, ReadonlyArray<string>>>): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    Object.entries(modules).forEach(([name, dependencies]) => moduleStatusService.setArrived(name, dependencies));
    return moduleStatusService;
}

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

    it("records the services a module registers, in order, each once", () => {
        const moduleStatusService = createStatuses({ workspace: [], devtools: [] });
        const changed = vi.fn();
        moduleStatusService.entries.onChanged(changed);

        moduleStatusService.setRegistered("workspace", "tab-service");
        moduleStatusService.setRegistered("workspace", "draft-service");
        moduleStatusService.setRegistered("workspace", "tab-service");

        expect(moduleStatusService.entries.value.map(entry => entry.services)).toEqual([["tab-service", "draft-service"], undefined]);
        expect(changed).toHaveBeenCalledTimes(2);
    });

    it("moves a service to the module that replaces it, in one change", () => {
        const moduleStatusService = createStatuses({ workspace: [], devtools: [] });
        moduleStatusService.setRegistered("workspace", "tab-service");
        moduleStatusService.setRegistered("workspace", "draft-service");
        const changed = vi.fn();
        moduleStatusService.entries.onChanged(changed);

        moduleStatusService.setRegistered("devtools", "tab-service");
        expect(moduleStatusService.entries.value.map(entry => entry.services)).toEqual([["draft-service"], ["tab-service"]]);
        expect(changed).toHaveBeenCalledOnce();

        moduleStatusService.setRegistered("devtools", "draft-service");
        expect(moduleStatusService.entries.value.map(entry => entry.services)).toEqual([undefined, ["tab-service", "draft-service"]]);

        moduleStatusService.setRegistered("project", "tab-service");
        expect(moduleStatusService.entries.value.at(-1)).toEqual({ name: "project", services: ["tab-service"], status: "loading" });
    });

    it("keeps the modules in the order each was first heard of", () => {
        const moduleStatusService = new ModuleStatusService();

        moduleStatusService.setLoading("workspace");
        moduleStatusService.setArrived("devtools", []);
        moduleStatusService.setLoaded("workspace");

        expect(moduleStatusService.entries.value.map(entry => entry.name)).toEqual(["workspace", "devtools"]);
    });

    it("follows what a module needs all the way down, and leaves out the module itself", () => {
        const moduleStatusService = createStatuses({ core: [], shell: ["core"], area: ["shell"], app: ["area"], other: ["core"] });

        expect(moduleStatusService.getModuleDependencies("app")).toEqual(["area", "shell", "core"]);
    });

    it("answers the nearest modules a module needs first, in the order each lists them", () => {
        const moduleStatusService = createStatuses({ react: [], router: [], store: [], shell: ["react", "router"], app: ["shell", "store"] });

        expect(moduleStatusService.getModuleDependencies("app")).toEqual(["shell", "store", "react", "router"]);
    });

    it("answers a module needed two ways once, where it is nearest", () => {
        const moduleStatusService = createStatuses({ core: [], shell: ["core"], area: ["shell"], app: ["area", "core"] });

        expect(moduleStatusService.getModuleDependencies("app")).toEqual(["area", "core", "shell"]);
    });

    it("answers each module once when modules need each other", () => {
        const moduleStatusService = createStatuses({ first: ["second"], second: ["first"], app: ["first"] });

        expect(moduleStatusService.getModuleDependencies("app")).toEqual(["first", "second"]);
        expect(moduleStatusService.getModuleDependencies("first")).toEqual(["second"]);
    });

    it("answers no needed modules for one it hasn't heard of, or whose dependencies aren't known yet", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setLoading("app");

        expect(moduleStatusService.getModuleDependencies("missing")).toEqual([]);
        expect(moduleStatusService.getModuleDependencies("app")).toEqual([]);
    });
});
