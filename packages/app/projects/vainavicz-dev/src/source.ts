/** The text of `vainavicz-dev.project.ts`, the file the workspace shows for vainavicz.dev. */
export const source = `/** This site: a workbench shell whose areas and
 *  projects each plug in as a module. */
export class VainaviczDevProject implements IProject {
    readonly name = "vainavicz.dev";
    readonly dependencies = [ShrubCore];
    readonly routes = ["/", "/project/:id"];
    readonly stack = ["React", "TypeScript", "Vite"];
}`;
