# `@projects/forms`

atom.forms, as a project the workspace opens: one shrub module that registers it through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`atom.forms`, first in `order`) and the file
`/project/forms` shows (`forms.project.ts`).

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/workbench` (for `IModuleBootstrapper`),
`@areas/workspace`, `@shrub/core`.

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `FormsProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import. |
| `src/module.ts` | `FormsProjectModule`, `name: "project-forms"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `forms.project.ts`, as a template string. For now it is the design concept's placeholder copy. |

No tests yet: the package is a registration and a string. Its first component brings the first tests.

## A new project from this one

1. Copy the package, and rename it `@projects/<name>` in `package.json`.
2. Rename the module class, its `name` (`project-<name>`) and the bootstrapper export in `src/index.ts`.
3. Give the project its own `id`, `title`, `order` and file.
4. Add the bootstrapper to the web app's `main.tsx` and the package to its `package.json`; until then the project
   does not load.
5. Add a `CLAUDE.md`.
