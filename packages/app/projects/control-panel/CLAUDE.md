# `@projects/control-panel`

The control panel, as a project the workspace opens: a demo of switching the site's own modules on and off without
deploying new code. One shrub module that registers it through `IWorkspaceConfiguration.registerProject`, with its
manifest entry (`control-panel`, fourth in `order`, kind `"demo"`), the file `/project/control-panel` shows
(`control-panel/bootstrapper.ts`), and what it draws beside it. The switches themselves are `@app/control-panel`'s;
this project is where a visitor sees them.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/workbench` (for `IModuleBootstrapper`),
`@areas/workspace`, `@shrub/core`; `@common/testing` for the tests.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
project's own name everywhere (package, `id`, module, and the folder of the file it shows).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `ControlPanelProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import. It never asks the control panel, so the panel can't switch itself off and leave the visitor no way back. |
| `src/module.ts` | `ControlPanelProjectModule`, `name: "project-control-panel"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `control-panel/bootstrapper.ts`, as a template string: the workbench's own `packages/app/workbench/src/bootstrapper.ts`, word for word, its backticks escaped. A change to that file is copied here by hand (`source.test.ts` fails until it is). |
| `src/components/preview.tsx` | What it draws beside its file, loaded lazily in its own `control-panel-preview` chunk. A placeholder paragraph until the panel is built. |

## The file

The file is the code that does the switching, the workbench's bootstrapper: it loads the control panel first, asks
it about every bootstrapper, then loads the rest. **It is not editable**, as the demo's point is that the code stays
as it is while the switches change what loads.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's, the workspace's and the shared
packages' source through the vitest aliases. `source.test.ts`: `source` is the workbench's `bootstrapper.ts`, word
for word. It reads the file from a path built from `import.meta.url`, and brings Node's types itself
(`/// <reference types="node" />`), as `@projects/vainavicz-dev`'s `source.test.ts` does.
