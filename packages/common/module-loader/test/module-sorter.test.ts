import { IModule } from "@shrub/core";
import { describe, expect, it } from "vitest";

import { ModuleSorter } from "../src";

/** A module that needs nothing. */
class CoreModule implements IModule {
    readonly name = "core";
}

/** A module that needs the core. */
class ShellModule implements IModule {
    readonly name = "shell";
    readonly dependencies = [CoreModule];
}

/** A module that needs the core, then the shell: the core is put already by the time the shell is reached through it. */
class AreaModule implements IModule {
    readonly name = "area";
    readonly dependencies = [CoreModule, ShellModule];
}

/** Another class named as the core is. */
class OtherCoreModule implements IModule {
    readonly name = "core";
}

/** What the sorter has put, as names and the names of what each needs. */
function toOrder(sorter: ModuleSorter): [string, ReadonlyArray<string>][] {
    return sorter.modules.map(({ dependencies, module }) => [module.name, dependencies]);
}

describe("ModuleSorter", () => {
    it("puts each module after the modules it needs, and answers its name", () => {
        const sorter = new ModuleSorter();

        expect(sorter.add(AreaModule)).toBe("area");
        expect(toOrder(sorter)).toEqual([["core", []], ["shell", ["core"]], ["area", ["core", "shell"]]]);
    });

    it("makes a class once, so a class reached again is the same module", () => {
        const sorter = new ModuleSorter();
        sorter.add(ShellModule);
        sorter.add(AreaModule);
        sorter.add(CoreModule);

        expect(toOrder(sorter).map(([name]) => name)).toEqual(["core", "shell", "area"]);
        expect(sorter.modules[0].module).toBeInstanceOf(CoreModule);
    });

    it("takes a module itself, and leaves one whose name is put already where it is", () => {
        const sorter = new ModuleSorter();
        const core = new CoreModule();
        sorter.add(core);
        sorter.add(OtherCoreModule);
        sorter.add(ShellModule);

        expect(toOrder(sorter)).toEqual([["core", []], ["shell", ["core"]]]);
        expect(sorter.modules[0].module).toBe(core);
    });

    it("refuses what shrub refuses, in shrub's words", () => {
        const looped: IModule = { name: "loop", get dependencies() { return [this]; } };

        expect(() => new ModuleSorter().add(looped)).toThrow("Circular dependency has been detected with module loop");
        expect(() => new ModuleSorter().add({})).toThrow("Object (Object) is not a module.");
        expect(() => new ModuleSorter().add(42)).toThrow("Invalid dependency type (number).");

        const sorter = new ModuleSorter();
        sorter.add(new CoreModule());
        expect(() => sorter.add(new CoreModule())).toThrow("Duplicate module instances core.");
    });

    it("refuses a bootstrapper's module whose name isn't the one the bootstrapper gives it", () => {
        const sorter = new ModuleSorter();

        expect(sorter.add(CoreModule, "core")).toBe("core");
        expect(() => sorter.add(ShellModule, "workspace")).toThrow("The bootstrapper of workspace imports a module named shell.");
        expect(toOrder(sorter)).toEqual([["core", []]]);
    });
});
