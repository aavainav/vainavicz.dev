# `@projects/control-panel`

The control panel, as a project the workspace opens: a demo of switching the site's own modules on and off without
deploying new code. One shrub module that registers it through `IWorkspaceConfiguration.registerProject`, with its
manifest entry (`control-panel`, fourth in `order`, kind `"demo"`), the file `/project/control-panel` shows
(`control-panel/bootstrapper.ts`), and what it draws beside it. The switches themselves are `@app/control-panel`'s;
this project is where a visitor sees them.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/control-panel` (the switches the panel draws),
`@app/workbench` (for `IModuleBootstrapper`), `@areas/workspace`, `@common/react` (for `useService`), `@shrub/core`;
`@common/testing` for the tests. Its styles are `@common/ui`'s `_control-panel.scss`.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
project's own name everywhere (package, `id`, module, and the folder of the file it shows).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `ControlPanelProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import. It never asks the control panel, so the panel can't switch itself off and leave the visitor no way back. |
| `src/module.ts` | `ControlPanelProjectModule`, `name: "project-control-panel"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `control-panel/bootstrapper.ts`, as a template string: the workbench's own `packages/app/workbench/src/bootstrapper.ts`, word for word, its backticks escaped. A change to that file is copied here by hand (`source.test.ts` fails until it is). |
| `src/components/preview.tsx` | What it draws beside its file, loaded lazily in its own `control-panel-preview` chunk: the panel. See *The panel*. |
| `src/components/switch.tsx` | `Switch`: a module's switch, On and Off side by side as the theme toggle draws them, the one set filled; with no `onToggle` it is a module always on, drawn on and unpressable. |

## The file

The file is the code that does the switching, the workbench's bootstrapper: it loads the control panel first, asks
it about every bootstrapper, then loads the rest. **It is not editable**, as the demo's point is that the code stays
as it is while the switches change what loads.

## The panel

The preview draws the site's control panel (`IControlPanelService`), in the workspace's own classes for its bar, so it
matches the other previews:

- **A switch for each module the bootstrappers ask about** (`names`, in `main.tsx`'s order), so a project added later
  gets one without a change here. Each row says whether this page loaded the module (`Loaded`, `Not loaded`), and its
  switch starts as the page loaded it. A switch is a `button` with `role="switch"`, `aria-checked`, and the module's
  name as its label.
- **The modules always on**, under the switches, each with why: the workbench (no bootstrapper), the workspace (every
  project needs it) and `project-control-panel` (off, the visitor would have no way back). Their bootstrappers never
  ask, so their switches are drawn on, dimmed and disabled.
- **The bar**: `As loaded`, or how many switches differ from what the page loaded (`1 change`, `2 changes`); then
  **Reset**, which turns every switch back on, as the site is written (dimmed while none is off); and **Publish**,
  which keeps the switches (`publish`, the modules off in `main.tsx`'s order) and reloads the page (`reload`), so the
  bootstrapper on the left leaves out what is off (dimmed while nothing has changed). Publish is filled with the
  accent once there is a change.
- A line above the switches says what Publish does, and that a real site keeps its switches on its server, where this
  one keeps them in the visitor's browser.

Element ids, for the tests: `control-panel-preview`, `control-panel-preview__status` (what the bar says),
`control-panel-preview__reset`, `control-panel-preview__publish`, and `control-panel-preview__switch-<module name>`.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's, the workspace's and the shared
packages' source through the vitest aliases.

- `preview.test.ts` draws the panel over a real `ControlPanelService` asked about the four projects that can be
  switched, its `publish` watched and its `reload` watched rather than run, as jsdom can't reload a page: a switch per
  module in order, each on and loaded; the modules always on, unpressable; a module the page loaded off drawn off and
  not loaded; the changes counted, and `As loaded` again once they are flipped back; Publish keeping the modules off,
  in order, for the next page load, then reloading; and Reset turning every switch back on, a change from a page that
  loaded with one off. Each test clears local storage after itself.
- `source.test.ts`: `source` is the workbench's `bootstrapper.ts`, word for word. It reads the file from a path built
  from `import.meta.url`, and brings Node's types itself (`/// <reference types="node" />`), as
  `@projects/vainavicz-dev`'s `source.test.ts` does.
