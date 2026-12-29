import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";

import { ModuleService } from "../src/services/module";

/** The loader's record of a site whose main.tsx lists `first`, for events, and `second`, for routing, both still loading, on a shell that has loaded. */
function createStatuses(): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setLoading("first", "events");
    moduleStatusService.setLoading("second", "routing");
    return moduleStatusService;
}

describe("ModuleService", () => {
    it("holds every module main.tsx lists, in order, with its category and where the loader records it, and none of the shell's own", () => {
        const moduleStatusService = createStatuses();
        moduleStatusService.setFailed("second", "import", new Error("offline"));

        expect(new ModuleService(moduleStatusService).modules.value).toEqual([{ category: "events", name: "first", status: "loading" }, { category: "routing", name: "second", status: "failed" }]);
    });

    it("raises every module as one loads", () => {
        const moduleStatusService = createStatuses();
        const changed = vi.fn();
        new ModuleService(moduleStatusService).modules.onChanged(changed);

        moduleStatusService.setLoaded("second");

        expect(changed.mock.calls).toEqual([[[{ category: "events", name: "first", status: "loading" }, { category: "routing", name: "second", status: "loaded" }]]]);
    });

    it("holds the page a module registers with that module alone, and raises every module with it", () => {
        const moduleService = new ModuleService(createStatuses());
        const changed = vi.fn();
        moduleService.modules.onChanged(changed);

        moduleService.registerPage("second", { description: "Finds the way." });

        const modules = [{ category: "events", name: "first", status: "loading" }, { category: "routing", name: "second", page: { description: "Finds the way." }, status: "loading" }];
        expect(moduleService.modules.value).toEqual(modules);
        expect(changed.mock.calls).toEqual([[modules]]);
    });
});
