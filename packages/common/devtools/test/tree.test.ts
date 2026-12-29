import { describe, expect, it } from "vitest";

import { createTree, IMapModule } from "../src/map/tree";

import { fewModules, manyModules, someModules } from "./sample-modules";

const shell = "workbench";

/** What each module hangs from, by name. */
function toHosts(modules: ReadonlyArray<IMapModule>): Record<string, string> {
    return Object.fromEntries(createTree(modules, shell).map(({ host, name }) => [name, host]));
}

describe("createTree", () => {
    it("places nothing for a shell on its own", () => {
        expect(createTree([{ name: shell, dependencies: [] }], shell)).toEqual([]);
    });

    it("hangs each module from the one it needs, and what the shell needs below it", () => {
        expect(createTree(fewModules, shell)).toEqual([
            { host: "workbench", isRoot: true, name: "react" },
            { host: "workbench", isRoot: false, name: "workspace" },
            { host: "workbench", isRoot: false, name: "services" },
            { host: "workspace", isRoot: false, name: "project" }
        ]);
    });

    it("leads from every module to the shell, however many there are", () => {
        for (const modules of [fewModules, someModules, manyModules]) {
            const hosts = toHosts(modules);

            expect(Object.keys(hosts)).toHaveLength(modules.length - 1);
            for (const name of Object.keys(hosts)) {
                let current = name;
                for (let step = 0; step < modules.length && current !== shell; step++) {
                    current = hosts[current];
                }

                expect(current).toBe(shell);
            }
        }
    });

    it("gives the same tree every time for the same modules", () => {
        expect(createTree(manyModules, shell)).toEqual(createTree(manyModules, shell));
    });

    it("hangs a module that needs several from the one furthest from the shell, whatever order they are listed in", () => {
        const modules = [
            { name: "export", dependencies: ["workbench", "charts", "reports"] },
            { name: "charts", dependencies: ["reports"] },
            { name: "reports", dependencies: ["workbench"] },
            { name: "workbench", dependencies: [] }
        ];

        expect(toHosts(modules)).toEqual({ charts: "reports", export: "charts", reports: "workbench" });
    });

    it("hangs what a root needs from that root, and a module that needs only a root from the shell", () => {
        const modules = [
            { name: "workbench", dependencies: ["react-router"] },
            { name: "react-router", dependencies: ["react"] },
            { name: "react", dependencies: [] },
            { name: "theme", dependencies: ["react"] }
        ];

        expect(createTree(modules, shell)).toEqual([
            { host: "workbench", isRoot: true, name: "react-router" },
            { host: "react-router", isRoot: true, name: "react" },
            { host: "workbench", isRoot: false, name: "theme" }
        ]);
    });

    it("hangs a module still loading, or whose import failed, from the shell, as its dependencies aren't known", () => {
        const modules = [...fewModules.filter(({ name }) => name !== "project"), { name: "project" }];

        expect(toHosts(modules).project).toBe(shell);
    });

    it("passes over a needed module that isn't listed", () => {
        expect(toHosts([...fewModules, { name: "report", dependencies: ["missing"] }]).report).toBe(shell);
    });

    it("places every module of a loop", () => {
        const modules = [
            { name: "workbench", dependencies: ["react"] },
            { name: "react", dependencies: ["workbench"] },
            { name: "first", dependencies: ["second"] },
            { name: "second", dependencies: ["first"] },
            { name: "itself", dependencies: ["itself"] }
        ];

        expect(toHosts(modules)).toEqual({ first: "second", itself: "workbench", react: "workbench", second: "workbench" });
    });
});
