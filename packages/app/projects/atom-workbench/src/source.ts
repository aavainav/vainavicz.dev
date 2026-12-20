/** The text of `atom-workbench.project.ts`, the file the workspace shows for atom.workbench. */
export const source = `/** A back-office app where every area is a module
 *  that plugs itself into one shell. */
export class AtomWorkbenchProject implements IProject {
    readonly name = "atom.workbench";
    readonly dependencies = [ShrubCore, AtomFormsProject];
    readonly areas = [
        "overview", "agencies", "code-lists",
        "data-entry", "form-configurations",
        "queues", "reports", "ticket-numbers",
        "users"
    ];
    readonly stack = ["React", "react-router", "zod"];
}`;
