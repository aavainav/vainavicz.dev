# `@projects/vainavicz-dev`

vainavicz.dev, this site, as a project the workspace opens: one shrub module that registers it through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`vainavicz.dev`, third in `order`), the file
`/project/vainavicz-dev` shows (`vainavicz-dev/main.tsx`), and what it draws beside it.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/control-panel` (the control panel the
composition's bootstrappers ask), `@app/workbench`, `@areas/workspace`, `@projects/atom-forms`,
`@projects/atom-workbench`, `@projects/control-panel`, `@projects/records-bot`, `@projects/shrub-core` (the packages
`main.tsx` imports, which the composition runs it against, and whose `IProjectService` the details find a project's
page in), `@common/react` (for `useService`), `@shrub/core`, `react-router` (the details' link to a project);
`@common/testing` for the tests. Its styles are `@common/ui`'s `_constellation.scss`.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
project's own name everywhere (package, `id`, module, and the folder of the file it shows).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `VainaviczDevProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import, while the control panel has the module on (`controlPanel.ifOn("project-vainavicz-dev", ...)`). |
| `src/module.ts` | `VainaviczDevProjectModule`, `name: "project-vainavicz-dev"`. Registers `CompositionService` in `configureServices`, and the project in `configure`, its file `editable`, so the visitor can edit it. |
| `src/modules.ts` | `modules`: what `main.tsx` can import, by the name it imports each under: the site's own packages, as the site has them loaded, and its stylesheet (`stylesheet`, the import's name), an empty module here. Exactly `main.tsx`'s imports (`modules.test.ts`). |
| `src/services/composition.ts` | `ICompositionService` / `CompositionService`: reads what a version of `main.tsx` puts together. See *The composition*. |
| `src/source.ts` | The text of `vainavicz-dev/main.tsx`, as a template string: this site's own entry, `packages/web/src/main.tsx`, word for word. A change to that file is copied here by hand (`source.test.ts` fails until it is). |
| `src/components/preview.tsx` | What it draws beside its file, loaded lazily in its own `vainavicz-dev-preview` chunk: under a bar saying what it shows, the file read as the visitor edits it, then its chart and a caption. See *The chart*. |
| `src/components/constellation.tsx` | `Constellation`: the chart of a composition, a star per module, each a button that chooses it. Lays the stars out (`toStars`), and draws the marks, the lines, the stars and the legend. See *The chart*. |
| `src/components/constellation-star.tsx` | `ConstellationStar`: a module's star, drawn by its kind, with its name; the button that chooses it. Also `IStar`, a star laid out, and `StarKind`. |
| `src/components/constellation-body.tsx` | `ConstellationBody`: a module's dot in a faint ring, filled when `main.tsx` lists it. A body's star draws one, and so does the legend. |
| `src/components/constellation-legend.tsx` | `ConstellationLegend`: what the marks mean, along the chart's foot, at the `y` the chart gives it. |
| `src/components/module-details.tsx` | `ModuleDetails`: what the chosen star's package does, under the caption. See *The details*. |
| `src/descriptions.ts` | `descriptions`: the package each module `main.tsx` loads as written comes from, and what it does, written for a visitor, by the module's name. Exactly those modules (`descriptions.test.ts`). |

## The composition

`CompositionService.compose(source)` answers what a version of `main.tsx` puts together, without starting any of it:
whether it starts the workbench (`isStarted`), whether it imports the stylesheet (`isStyled`), and every module
starting it would load (`modules`), in the order shrub loads them, each after the modules it needs.

- **It runs the file against the site's own packages.** The workspace's `CompileService` compiles it (imports become
  `require` calls), and it runs as the body of an async function, since `main.tsx` awaits at its top level, with a
  `require` that answers from `modules`, so the packages are the ones the site has loaded. Their one change:
  `WorkbenchBootstrapper.start` notes the bootstrappers it is given and starts nothing. An import `modules` doesn't
  have is refused, naming what `main.tsx` can import.
- **It follows the bootstrappers as starting the workbench would**: the workbench first (with the control panel it
  needs), then each bootstrapper called with the site's control panel (`IControlPanelService`), one answering
  `undefined` left out, and the module of each of the rest. So **a project the visitor has switched off is left out of
  the chart**, as the site left it out, and the caption counts one bootstrapper fewer. shrub's own walk
  (`ModuleLoader`'s `expandAndSortModules`) is private, so `follow` does what it does: a function is constructed, or
  called and what it answers followed if it can't be (an import); a module is made once per class; each module comes
  after the modules it needs; and what shrub refuses (a cycle, an object that isn't a module, two instances of one
  module class) is refused in shrub's words.
- **Each module carries what the chart needs** (`IComposedModule`): its `name`, the names of its `dependencies`,
  whether `main.tsx` lists it (`isListed`) rather than its loading because another module needs it, and the name its
  package exports its bootstrapper under (`listedAs`, `WorkspaceBootstrapper`), none for a bootstrapper written in the
  file.
- The file runs in the site's page, as anything typed into the browser's console would, so it reaches only the
  visitor's own tab; and as it starts nothing, it never loads the site a second time.

## The chart

The preview composes the file (`Reading main.tsx…` until it has), then draws `Constellation`, a star chart of the
modules starting the workbench would load, in a `figure` with a caption, and the details under it (*The details*).
Composing compiles the file even as written, so **sucrase downloads when vainavicz.dev's page opens**, not only on an
edit.

**The file is editable, and the chart follows the edits.** The workspace's editor gives the file its bar (Editable or
Edited, and Reset) and keeps the visitor's draft for the session; the preview draws the rest, in the workspace's own
classes, so it matches atom.forms' preview:

- **A bar** (`workspace__bar`) says what the preview shows: `As written`, `Updating…` from the first key until an
  edit's chart is drawn, `Your edit`, or `Error`.
- **An edit is read once typing pauses for 300ms**, not at every key, so a half-typed word doesn't flash an error;
  shorter than a preview page's 600, as a reading takes no page load. Back as written, it is read at once. A reading
  that ends after a newer one began is dropped.
- **An edit that fails keeps the last good chart**, and what went wrong shows under the bar (`workspace__problem`, a
  live region, in the `error` colour) until an edit reads again. A file that fails before any reading has worked
  shows only that.
- **An edit that never starts the workbench** is a reading, not an error: the workspace's hint says so in place of
  the chart.
- **The file runs in the visitor's own page**, as anything typed into the console would: an edit that never ends
  (`while (true);`) holds up their tab, and since the draft is kept for the session, a reload runs it again; closing
  the tab ends it. atom.forms' sandbox is the same, as its frame shares the page's thread.

- **Columns, in the order shrub loads them**: a module that needs nothing is in the first column, any other one
  column past the furthest of the modules it needs, so as written `control-panel`, `react` and `react-router`, then the
  workbench, then the workspace, then the six projects. Columns are at most 109 units apart, closer when that leaves the
  last column's names no room. A column's stars spread evenly about the chart's middle, at most 140 apart and over 300
  at most, each nudged across in turn (0, 12, 6, -10) so the chart reads as stars, not a grid.
- **Three kinds of star**: the workbench, which always loads, is the bright star (the accent, with a core); a module
  that needs others and is needed is a planet (the workspace as written), with a core when it is listed, dashed and
  empty when it loads only for the modules that need it; every other module is a body, a dot in a faint ring, filled
  when `main.tsx` lists it and hollow when it doesn't.
- **A dashed line** runs from each module to each one it needs.
- **Names**: under a star, or beside it in the last column, where there is room; in ink when `main.tsx` lists the
  module, muted when it doesn't, as the legend's filled and hollow dots are. Each is outlined in the background's
  colour, so a line passing behind a name (as the one to `project-vainavicz-dev` passes behind `workspace`) stops
  short of its letters.
- **Registration marks** every 80 units, left out wherever they would sit on a star or a last-column name, and a
  legend along the foot: listed, loaded for another module, needs.
- **The caption** counts what `main.tsx` lists and what loads, in the singular for one, and says whether the site is
  styled: `main.tsx lists 7 bootstrappers · 11 modules load · styled by @common/ui/theme/_main.scss`.
- **Each star is a button** (`role="button"`, in the tab order) that chooses it: a click, or Enter or Space. Choosing
  the chosen star again lets it go. The chosen star is pressed (`aria-pressed`), ringed in the keyword colour, and its
  lines lit in it: to what it needs, and from what needs it. A circle round each star, filled but unseen, makes a
  body's small dot easier to hit; its name chooses it too. The site's focus ring outlines a star the keyboard focuses,
  and its name; a click's focus gets no ring, though SVG's own stylesheet would ring it.
- **For a screen reader** the chart is a group, `What main.tsx loads`, of the stars, each named for its module, with
  `loaded for another module` after those `main.tsx` doesn't list. The marks, lines and legend are hidden from it, as
  the stars' names say what they show.

## The details

`ModuleDetails`, under the caption, says what the chosen star's package does; until one is chosen, how to choose one.
It is one `section`, a live region, so a screen reader hears each choice. The preview keeps the chosen star by its
module's name, so it stays chosen as the file changes, for as long as its module still loads.

- **The head**: the module's name, its package, and a × that closes the details.
- **What it does**, from `descriptions`. A module written in `main.tsx` has no entry, and no package: `Written in
  main.tsx, not one of the site's packages.`
- **The facts**: `Listed as`, the bootstrapper's export name, for a module `main.tsx` lists (`a bootstrapper written
  in main.tsx` for one it writes); `Needs`, always (`nothing` for none); `Needed by`, when anything is: the module's
  name for one, else a count, in projects when each is one (`6 projects`); and `Opens`, a link to the page of the
  project a `project-<id>` module registers, when the workspace's `IProjectService` has it, so a module a visitor
  writes has none.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's, the workspace's, the projects' and
the shared packages' source through the vitest aliases, as atom-forms' does.

- `composition-service.test.ts`, with the real `CompileService` (sucrase), a real `ControlPanelService` and the
  packages: `main.tsx` as written (the workspace and the six projects listed, the workbench, the control panel,
  `react` and `react-router` loaded for them, dependencies first, styled); a project the control panel has switched
  off left out; each project's bootstrapper asking the control panel by its module's own name, but the control panel's
  own project's, which never asks; a project's
  bootstrapper taken out; `WorkspaceBootstrapper` taken out, the workspace still loading
  for the projects but not listed; the stylesheet's import taken out; the workbench never started; a bootstrapper
  answering nothing; a module written in the file; a module that needs itself, refused as shrub refuses it; an import
  the site doesn't have; and a file that throws.
- `constellation.test.ts`, the chart of a composition given: a star per module, in its column; the kinds of star; the
  workspace dashed when not listed; a line per module needed, between the stars; names beside the last column's stars
  and under the rest; a column spread about the middle, with six stars and with five; each star a button, named for
  a screen reader, and what only the eye needs hidden; choosing a star by click, Enter and Space, and letting go of
  the chosen one; and the chosen star ringed and pressed, with its lines lit.
- `descriptions.test.ts`: `descriptions` covers exactly the modules `main.tsx` loads as written, and names, for each
  it lists, the package `main.tsx` imports its bootstrapper from.
- `module-details.test.ts`, over a real `ProjectService` with atom.forms registered, in a `MemoryRouter`: the hint in a
  live region; the workspace's head, text and facts; `react`, needing nothing; a project, linked to its page; a module
  written in `main.tsx`; and the ×.
- `preview.test.ts`, over a real `CompositionService`, `CompileService` and `ControlPanelService` (every module on)
  and an empty `ProjectService`, drawn again
  with each version of the file as the editor would: `Reading main.tsx…`, then the chart of `main.tsx` as written and
  its caption; one bootstrapper and no stylesheet; a file that never starts the workbench; a file that throws; an edit
  read once typing pauses, not at a key on the way, with the bar going `Updating…`, `Your edit` and back to `As
  written`; a failing edit keeping the last good chart; a star kept chosen through an edit, and let go when an edit
  takes its module out; and a star chosen, let go, and closed. The first reading loads sucrase, so the waits are 5
  seconds rather than the usual one.
- `main.ts`, shared by the tests: `asWritten`, what `main.tsx` loads as written, and `edit`, the file with changes
  made, each of which must find its text.
- `modules.test.ts`: `modules` holds exactly what `main.tsx` imports.
- `source.test.ts`: `source` is `packages/web/src/main.tsx`, word for word. It reads the file from a path built from
  `import.meta.url`, not `new URL(path, import.meta.url)`, which Vite rewrites to the address it serves the file at.
  It is the one test that reads from disk, so it brings Node's types itself (`/// <reference types="node" />`): the
  test tsconfig, like every package's, has `"types": []`, and its `typeRoots` would not find them anyway.
