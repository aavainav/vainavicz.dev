import { describe, expect, it, vi } from "vitest";
import { ModuleStatusService } from "@common/module-loader";

import { ModuleService } from "../src/services/module";

/** The loader's record of a site whose main.tsx lists `first` and `second`, both still loading, on a shell that has loaded. */
function createStatuses(): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setLoaded("workbench");
    moduleStatusService.setLoading("first");
    moduleStatusService.setLoading("second");
    return moduleStatusService;
}

describe("ModuleService", () => {
    it("holds every module main.tsx lists, in order, with where the loader records it, and none of the shell's own", () => {
        const moduleStatusService = createStatuses();
        moduleStatusService.setFailed("second", "import", new Error("offline"));

        expect(new ModuleService(moduleStatusService).getModules()).toEqual([{ name: "first", status: "loading" }, { name: "second", status: "failed" }]);
    });

    it("raises every module as one loads", () => {
        const moduleStatusService = createStatuses();
        const changed = vi.fn();
        new ModuleService(moduleStatusService).onChanged(changed);

        moduleStatusService.setLoaded("second");

        expect(changed.mock.calls).toEqual([[[{ name: "first", status: "loading" }, { name: "second", status: "loaded" }]]]);
    });
});
