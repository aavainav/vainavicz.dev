import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";

import { IMapModule } from "../src/map/tree";
import { IAppModule } from "../src/models/module";
import { ModuleService } from "../src/services/module";

import { fewModules, manyModules } from "./sample-modules";

/** The loader's record of an app whose modules have all loaded. */
function createStatuses(modules: ReadonlyArray<IMapModule>): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    for (const { dependencies = [], name } of modules) {
        moduleStatusService.setArrived(name, dependencies);
        moduleStatusService.setLoaded(name);
    }

    return moduleStatusService;
}

/** The module named, as the service holds it now. */
function findModule(moduleService: ModuleService, name: string): IAppModule | undefined {
    return moduleService.modules.value.find(module => module.name === name);
}

describe("ModuleService", () => {
    it("holds every module the loader has recorded, in its order, though made after they loaded", () => {
        const moduleStatusService = createStatuses([{ name: "react" }, { name: "workbench", dependencies: ["react"] }]);
        const error = new Error("offline");
        moduleStatusService.setLoading("workspace");
        moduleStatusService.setArrived("workspace", ["workbench"], 180, ["configure"]);
        moduleStatusService.setFailed("workspace", "configure", error);
        moduleStatusService.setLoading("project");

        expect(new ModuleService(moduleStatusService).modules.value).toEqual([
            { dependencies: [], dependents: ["workbench"], host: "workbench", isRoot: true, name: "react", status: "loaded", tone: "root" },
            { dependencies: ["react"], dependents: ["workspace"], isRoot: false, name: "workbench", status: "loaded", tone: "shell" },
            {
                arrivedAt: 180,
                dependencies: ["workbench"],
                dependents: [],
                error: { message: "offline", stack: error.stack, step: "configure" },
                host: "workbench",
                isRoot: false,
                lifecycleMethods: ["configure"],
                name: "workspace",
                status: "failed",
                tone: 0
            },
            { dependents: [], host: "workbench", isRoot: false, name: "project", status: "loading", tone: 1 }
        ]);
    });

    it("raises every module each time the loader records a change", () => {
        const moduleStatusService = createStatuses(fewModules);
        const moduleService = new ModuleService(moduleStatusService);
        const statuses: unknown[] = [];
        moduleService.modules.onChanged(modules => statuses.push(modules.map(({ status }) => status)));

        moduleStatusService.setLoading("report");
        moduleStatusService.setArrived("report", ["workspace"], 180);
        moduleStatusService.setLoaded("report");

        const rest = fewModules.map(() => "loaded");
        expect(statuses).toEqual([[...rest, "loading"], [...rest, "loading"], [...rest, "loaded"]]);
    });

    it("moves a module from the shell to the one it needs as it arrives, keeping its tone", () => {
        const moduleStatusService = createStatuses(fewModules);
        moduleStatusService.setLoading("report");
        const moduleService = new ModuleService(moduleStatusService);
        const loading = findModule(moduleService, "report");

        moduleStatusService.setArrived("report", ["workspace"], 180);

        expect(loading).toMatchObject({ host: "workbench", tone: 3 });
        expect(findModule(moduleService, "report")).toMatchObject({ host: "workspace", tone: 3 });
        expect(findModule(moduleService, "workspace")?.dependents).toEqual(["project", "report"]);
    });

    it("names only the modules that need one themselves as its dependents", () => {
        const moduleService = new ModuleService(createStatuses(fewModules));

        expect(moduleService.modules.value.map(({ dependents, name }) => [name, dependents])).toEqual([
            ["react", ["workbench"]],
            ["workbench", ["workspace", "services"]],
            ["workspace", ["project"]],
            ["services", []],
            ["project", []]
        ]);
    });

    it("gives the ten tones in turn, passing over the shell and its roots", () => {
        const moduleService = new ModuleService(createStatuses(manyModules));

        const tones = moduleService.modules.value.map(({ tone }) => tone);

        expect(tones.slice(0, 3)).toEqual(["root", "root", "shell"]);
        expect(tones.slice(3)).toEqual(Array.from({ length: 29 }, (_, index) => index % 10));
    });
});
