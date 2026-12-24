# `@projects/atom-workbench`

atom.workbench, as a project the workspace opens: one shrub module that registers it through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`atom.workbench`, second in `order`), the file
`/project/atom-workbench` shows (`atom-workbench/main.tsx`), and what it draws beside it.

Module dependencies: `WorkspaceModule`. Package dependencies: `@areas/workspace`, `@common/module-loader` (for
`IModuleBootstrapper`), `@shrub/core`.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
project's own name everywhere (package, `id`, module, and the folder of the file it shows).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `AtomWorkbenchProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The bootstrapper: its module's name, `project-atom-workbench`, and the lazy import of it. |
| `src/module.ts` | `AtomWorkbenchProjectModule`, `name: "project-atom-workbench"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `atom-workbench/main.tsx`, as a template string: atom.workbench's own entry (`examples/01-app/src/main.tsx`), starting the workbench with every area's bootstrapper, its comment reworded. |
| `src/components/preview.tsx` | What it draws beside its file, loaded lazily in its own `atom-workbench-preview` chunk. A placeholder paragraph until the real demo is built. |

No tests yet: the package is a registration, some text and a placeholder. The real preview brings the first tests.
