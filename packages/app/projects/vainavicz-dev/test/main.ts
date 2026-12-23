import { IComposedModule } from "../src/services/composition";
import { source } from "../src/source";

/** What main.tsx loads as written, in shrub's order. */
export const asWritten: IComposedModule[] = [
    { dependencies: [], isListed: false, name: "control-panel" },
    { dependencies: [], isListed: false, name: "react" },
    { dependencies: [], isListed: false, name: "react-router" },
    { dependencies: ["control-panel", "react", "react-router"], isListed: false, name: "workbench" },
    { dependencies: ["workbench"], isListed: true, listedAs: "WorkspaceBootstrapper", name: "workspace" },
    { dependencies: ["workspace"], isListed: true, listedAs: "AtomFormsProjectBootstrapper", name: "project-atom-forms" },
    { dependencies: ["workspace"], isListed: true, listedAs: "AtomWorkbenchProjectBootstrapper", name: "project-atom-workbench" },
    { dependencies: ["workspace"], isListed: true, listedAs: "ControlPanelProjectBootstrapper", name: "project-control-panel" },
    { dependencies: ["workspace"], isListed: true, listedAs: "RecordsBotProjectBootstrapper", name: "project-records-bot" },
    { dependencies: ["workspace"], isListed: true, listedAs: "ShrubCoreProjectBootstrapper", name: "project-shrub-core" },
    { dependencies: ["workspace"], isListed: true, listedAs: "VainaviczDevProjectBootstrapper", name: "project-vainavicz-dev" }
];

/** main.tsx with each `[from, to]` made, as a visitor's edit would; each `from` must be there, so a test can't go stale. */
export function edit(...changes: [string, string][]): string {
    return changes.reduce((text, [from, to]) => {
        if (!text.includes(from)) {
            throw new Error(`main.tsx has no "${from}" to change.`);
        }

        return text.replace(from, to);
    }, source);
}
