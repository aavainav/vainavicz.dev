# `@projects/atom-workbench`

atom.workbench, as a project the workspace opens: one shrub module that registers it through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`atom.workbench`, second in `order`), the file
`/project/atom-workbench` shows (`atom-workbench.project.ts`), and what running it prints and draws.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/workbench` (for `IModuleBootstrapper`),
`@areas/workspace`, `@shrub/core`.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
project's own name everywhere (package, `id`, file, module, and the class inside the shown code).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `AtomWorkbenchProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import. |
| `src/module.ts` | `AtomWorkbenchProjectModule`, `name: "project-atom-workbench"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `atom-workbench.project.ts`, as a template string. For now it is the design concept's placeholder copy. |
| `src/output.ts` | The lines running it prints in the Output tab: atom.workbench's areas registering. Placeholder lines until the real ones are written. |
| `src/components/preview.tsx` | What running it draws in the Preview tab, loaded lazily in its own `atom-workbench-preview` chunk. A placeholder paragraph until the real demo is built. |

No tests yet: the package is a registration, some text and a placeholder. The real preview brings the first tests.
