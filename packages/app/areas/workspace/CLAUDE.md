# `@areas/workspace`

The IDE every project opens in. Projects plug into it the way areas plug into the workbench: each is a shrub module
(`@projects/*`) that registers itself through `IWorkspaceConfiguration.registerProject`. The workspace adds two
sections to the explorer: **Workspace**, with `overview.md`, the site's front page at `/`, and **Manifest**, a link
per project. It opens a project at `/project/:id`: its file, read-only and highlighted, under a tab strip (overview.md
and every project opened) ending in **▶ Run**, and under that a panel with two tabs: **Output**, what running the
project printed, and **Preview**, what it drew.

Module dependencies: `WorkbenchModule`. Package dependencies: `@app/workbench`, `@common/event-emitter`,
`@common/react`, `@shrub/core`, `react-router`, `zod`. Its styles are `@common/ui`'s (`_workspace.scss`, `_overview.scss`,
`_code.scss`, `_panel.scss`), not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkspaceBootstrapper` | The lazy module import the web app's `main.tsx` lists. |
| `WorkspaceModule` | `name: "workspace"`. What every project module depends on. |
| `IWorkspaceConfiguration` | What a project's `configure` resolves: `registerProject(project)`. |
| `IProject` | A project: its `id` (its address, `/project/<id>`), `title` (its manifest entry), `kind`, `order`, the `file` the editor shows, the `output` lines running it prints, and `preview()`, which loads what it draws. |
| `ProjectKind` | What a project is: `"app" \| "lib" \| "site"`. The overview's manifest shows it as it is, beside the project's name. |
| `IProjectFile` | The file the editor shows: its `name` (the tab's label) and `source`. |
| `IPreviewModule` | What `preview()` answers: a module whose `default` is the component the Preview tab draws, as `import("./components/preview")` gives it. |

The services and components are the workspace's own and are not exported.

## How it works

- **`WorkspaceModule.configure` calls `await next()` before anything else.** shrub's `next` is one iterator over every
  loaded module, so every module after the workspace (every project, since they depend on it) configures, and so
  registers, before the call returns. Only then does the workspace register its two areas with the workbench:
  `workspace`, the Workspace section with `overview.md` and the index route (`/`), and `manifest`, the Manifest
  section with a link per project, in `order` (unordered ones last), and the `project/:id` route. One module can own
  two areas because an area is a section of the explorer and its route. The workbench builds its router after that,
  so the routes are in place.
- **`Overview` is the site's front page**: the tab strip, then the course drawing (from the
  deep space concept, in both themes: the origin, a dashed course and `/PROJECT/:ID`), who built the site, a thin
  uppercase headline and the manifest again, a row per project in `order`: its number (its place in the list, `01`),
  its title, and its `kind` as written, each linking to its file. The text is the design concept's placeholder copy.
- `ProjectService` holds the projects; `registerProject` rejects an id already taken. The route's `Project`
  component looks its id up there and draws the workbench's `NotFound` for an id no project has. Otherwise it draws
  an `Editor`, **keyed by the project's id**, so opening another project starts its editor afresh.
- **`TabService` holds the editor's tabs**: the projects opened, in the order they opened (`open` leaves a project
  already in a tab where it is; `close` takes one out), raising `onChanged` with each change. overview.md's tab is
  always there, so it is not among them. The ids are kept in session storage (`IStorageService`, key `tabs`, checked
  with `tabsSchema`), so a reload keeps the tabs and a new visit starts with overview.md alone; an id that names no
  project now is passed over.
- **`Tabs` is the strip both pages draw**: overview.md's tab, then a tab per project in `TabService`, the one in the
  editor open (`projectId`, or overview.md's without one), then its `children`: ▶ Run, on a project. A tab is a
  `NavLink` to its page, and a project's has a × that closes it. **Closing the open tab opens the one to its left**:
  the project before it, or overview.md at `/`. `Editor` opens its project's tab as it is drawn, so a project opened
  from the explorer or the overview gets one.
- **Each page tells the workbench's status bar what it is** (`IStatusService.setEntries`), and clears that as it
  goes: the overview `overview.md` and `Markdown`, a project its file's name and `<n> lines · TypeScript`.
- **`RunService` runs projects and keeps each one's last run** (`IRun`: the `lines` printed so far and a `status`,
  `running` or `done`). `run(project)` prints the project's `output` one line every 120ms, then finishes; running
  again starts over and clears the old timer. `onChanged` is raised at the start and with every line. Runs outlive
  the editor, so leaving a project mid-run and coming back picks up where it was.
- `Editor` follows its project's run (`useRun`) and disables ▶ Run while it prints. **Until the visitor picks a
  panel tab, the panel follows the run**: Output while it prints, Preview once it is done. Pressing ▶ Run hands the
  choice back to the run.
- `Panel` draws the Output tab as the command (`> run <file>`, which the panel adds; a project's `output` holds only
  what the program prints) and the lines so far, and the Preview tab as the project's component once a run is done.
  Before a run, each tab says how to get one.
- `Preview` makes a `React.lazy` of the project's `preview` once (`useMemo`), inside a `Suspense` that says it is
  loading. A project's preview loads only the first time it shows, in a chunk of its own (`atom-forms-preview`).
- `HighlightService` splits code into tokens: strings, the keywords `class`, `export`, `implements` and `readonly`,
  types (a word starting with a capital), plain text between them, and whole doc-comment lines. It knows only what
  the projects' files use; a new keyword means adding it to `tokenPattern`. `Code` draws each line as a number
  (hidden from screen readers) and a `<code>` of `code__token--<kind>` spans.

## Element ids

`workspace-tabs` (the tab strip), `workspace-tabs__overview` and `workspace-tabs__<project id>` (its tabs),
`workspace-overview`, `workspace-overview__manifest` (its list of projects), `workspace-project`,
`workspace-project__run`, `workspace-code`,
`workspace-panel`, `workspace-panel__output` and `workspace-panel__preview` (its tabs, `role="tab"`),
`workspace-panel__body` (`role="tabpanel"`). They are for tests; styling is by the BEM classes `@common/ui` defines
(`workspace__tab--open`, `workspace__tab-close`, `workspace__run`, `overview__project`, `code__token--keyword`,
`panel__tab--open`, `panel__line--command`, ...).
The explorer's sections are the workbench's: `workbench-explorer__workspace` and `workbench-explorer__manifest`.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's and the shared packages' source
through the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile.

- `project-service.test.ts`: manifest order, finding by id, duplicate ids.
- `run-service.test.ts`, on fake timers: printing a line at a time then finishing, the changes raised, starting
  over without leaving a timer behind, a project that has not run.
- `highlight-service.test.ts`: a declaration, a string holding capitals, doc-comment lines.
- `tab-service.test.ts`: tabs in the order they opened, a project opened again keeping its place, closing, the
  changes raised, and the tabs kept for the session (an id no project has now, or a kept value that isn't a list of
  ids, passed over).
- `draw-workspace.ts` is the page tests' helper, not a test: `drawWorkspace(path, projects)` draws the overview (`/`)
  and the project route (`/project/:id`) in a memory router over the real services, and answers the `container`,
  the `router` and the `statusService` the pages set their entries on. Each page test clears `sessionStorage` after
  itself, since the tabs are kept there.
- `project.test.ts`: the open file's tab and numbered lines, its status entries, both panel tabs' hints before a
  run, a run printing its output and then showing the preview, not-found for an unknown id, and its status entries
  cleared when the visitor moves on.
- `overview.test.ts`: the manifest's rows (number, title, kind and link) in `order` rather than the order the
  projects registered in, its status entries, and a row opening its project's file.
- `tabs.test.ts`: a tab per project opened after overview.md's with the editor's open, the tabs kept on the
  overview, closing the open tab (to the one on its left, or overview.md for the last), and closing another tab
  leaving the editor where it is.

The `await next()` ordering needs the whole module loader, so it is checked in the browser rather than here.
