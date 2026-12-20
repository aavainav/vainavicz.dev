/** The text of `atom-forms.project.ts`, the file the workspace shows for atom.forms. */
export const source = `/** Citations, crash reports and warnings, drawn as
 *  the paper form or as a step-by-step wizard. */
export class AtomFormsProject implements IProject {
    readonly name = "atom.forms";
    readonly dependencies = [ShrubCore];
    readonly packages = [
        "@forms/core", "@forms/catalog",
        "@forms/workflow", "@forms/value-lists",
        "@forms/report-editor", "@forms/workbench"
    ];
    readonly stack = ["React", "TypeScript", "Vitest"];
}`;
