import { IMapModule } from "../src/map/tree";

/** Modules that each need the one given: `report-1`, `report-2`. */
function createModules(count: number, prefix: string, needed: string): IMapModule[] {
    return Array.from({ length: count }, (_, index) => ({ name: `${prefix}-${index + 1}`, dependencies: [needed] }));
}

/** An app of 5 modules, whose shell is `workbench`. */
export const fewModules: ReadonlyArray<IMapModule> = [
    { name: "react", dependencies: [] },
    { name: "workbench", dependencies: ["react"] },
    { name: "workspace", dependencies: ["workbench"] },
    { name: "services", dependencies: ["workbench"] },
    { name: "project", dependencies: ["workspace"] }
];

/** An app of 12, with two roots. */
export const someModules: ReadonlyArray<IMapModule> = [
    { name: "react", dependencies: [] },
    { name: "react-router", dependencies: [] },
    { name: "workbench", dependencies: ["react", "react-router"] },
    { name: "workspace", dependencies: ["workbench"] },
    ...createModules(3, "tool", "workbench"),
    ...createModules(5, "project", "workspace")
];

/** An app of 32, its modules up to three deep. */
export const manyModules: ReadonlyArray<IMapModule> = [
    ...someModules,
    { name: "reports", dependencies: ["workbench"] },
    { name: "charts", dependencies: ["reports"] },
    ...createModules(9, "report", "reports"),
    ...createModules(9, "chart", "charts")
];
