# `@app/control-panel`

The site's control panel: which of the modules `main.tsx` lists are switched on. A real site would keep the switches
on its server and change them without deploying new code; this one keeps them in the visitor's browser, so a visitor
can switch the site's own projects off and on in their own tab. `ControlPanelModule` is the first module the
workbench loads, on its own, so every bootstrapper can ask it whether its module loads.

Module dependencies: none. Package dependencies: `@shrub/core`, `zod`; `@common/testing` for the tests. It sits below
`@app/workbench`, which imports it, so it can't use the workbench's `IStorageService`: it reads and writes its one
key in local storage itself.

## Exports

| Export | What it is |
| --- | --- |
| `ControlPanelModule` | `name: "control-panel"`. Registers `ControlPanelService` with `tryRegister`, so an instance registered before it stays. |
| `IControlPanelService` / `ControlPanelService` | The switches: `names`, the modules that can be switched, in the order their bootstrappers asked (main.tsx's); `off`, those switched off when the page loaded; `ifOn(name, load)`, which answers `load` while the module is on and `undefined` while it's off, so its bootstrapper leaves it out; `publish(off)`, which keeps the switches for the next page load; and `reload()`, which loads the page again, so what was published loads. |

## How it works

- **The switches are read once, as the page loads**, since that is the only time a module loads: what is switched
  off is kept under the local key `control-panel`, a list of module names checked with `offSchema` (zod). A value that
  isn't a list of names, or isn't JSON, and storage the browser has switched off all read as nothing switched off.
- **`publish` changes the next page load, not this one**: `off` stays what the page loaded with. Publishing nothing
  switched off removes the key, as the site as written needs none. Storage switched off or full is ignored.
- **`reload` is `location.reload()`**, a method of the service rather than a call in the panel, so the panel's tests
  can watch it rather than run it (`@projects/control-panel`). jsdom can't reload a page, so it is checked in the
  browser, not here.
- **The workbench loads it in two phases**, as atom.workbench loads its session (`@app/workbench`'s
  `WorkbenchBootstrapper.start`): `ModuleLoader.load([ControlPanelModule])` on its own, whose `services` answer the
  control panel; every bootstrapper is called with it; then the workbench and the areas load, with that instance
  registered first (`ModuleLoader.configureServices(...)`). `WorkbenchModule` depends on `ControlPanelModule`, whose
  `tryRegister` then registers nothing, so **the instance the bootstrappers asked is the one the site's services
  answer**, as it is the one that knows `names`: the control panel's page lists them, and the workbench's status bar
  counts those loaded.
- **A bootstrapper becomes switchable by asking**:
  `controlPanel => controlPanel.ifOn("project-<name>", () => import("./module").then(...))`, with its module's own
  `name`. The projects' bootstrappers ask; the workspace's doesn't, so it can't be switched off, as every project
  needs it, and neither can the workbench, which has no bootstrapper.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`. `control-panel-service.test.ts`: every module on with nothing
kept; `ifOn` answering the import for a module on and nothing for one off; `names` listing each module once, in the
order asked, on or off; `publish` keeping the switches for the next page load and leaving this one's `off`; publishing
none removing the key; a kept value that isn't a list of names, or isn't JSON, passed over; storage switched off; and
the module loading on its own, and leaving an instance already registered in place, as the workbench's second load
relies on. Each test clears local storage after itself.
