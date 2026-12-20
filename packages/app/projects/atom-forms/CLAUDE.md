# `@projects/atom-forms`

atom.forms, as a project the workspace opens: one shrub module that registers it through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`atom.forms`, first in `order`), the file
`/project/atom-forms` shows (`atom-forms.project.ts`), and what running it prints and draws.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/workbench` (for `IModuleBootstrapper`),
`@areas/workspace`, `@shrub/core`.

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `AtomFormsProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import. |
| `src/module.ts` | `AtomFormsProjectModule`, `name: "project-atom-forms"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `atom-forms.project.ts`, as a template string. For now it is the design concept's placeholder copy. |
| `src/output.ts` | The lines running it prints in the Output tab. Placeholders that make no claims about the project. |
| `src/components/preview.tsx` | What running it draws in the Preview tab, loaded lazily (`preview: () => import("./components/preview")`, its own `atom-forms-preview` chunk). A placeholder paragraph until the real demo is built. |

No tests yet: the package is a registration, some text and a placeholder. The real preview brings the first tests.

## Naming

A project takes its name everywhere: the package (`@projects/atom-forms`), the project's `id` and so its address, the
file it shows, the module's `name` (`project-atom-forms`) and class, and the class inside the shown code
(`AtomFormsProject`), so nothing in the editor contradicts the tab above it.

## A new project from this one

1. Copy the package, and rename it `@projects/<name>` in `package.json`, `<name>` being the project's own name in
   kebab case (`atom.workbench` is `atom-workbench`).
2. Rename the module class, its `name` (`project-<name>`) and the bootstrapper export in `src/index.ts`.
3. Give the project its own `id`, `title`, `kind` (`"app"`, `"lib"` or `"site"`), `order`, file, output and preview.
4. Add the bootstrapper to the web app's `main.tsx` and the package to its `package.json`; until then the project
   does not load.
5. Add a `CLAUDE.md`.
