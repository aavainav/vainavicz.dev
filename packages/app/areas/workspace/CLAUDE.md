# `@areas/workspace`

The IDE every project opens in. Projects plug into it the way areas plug into the workbench: each is a shrub module
(`@projects/*`) that registers itself through `IWorkspaceConfiguration.registerProject`. The workspace lists them in
the explorer's Manifest section and opens a project at `/project/:id`: its file, read-only and highlighted, under a
tab strip ending in **▶ Run**, and under that a panel with two tabs: **Output**, what running the project printed,
and **Preview**, what it drew.

Module dependencies: `WorkbenchModule`. Package dependencies: `@app/workbench`, `@common/event-emitter`,
`@common/react`, `@shrub/core`, `react-router`. Its styles are `@common/ui`'s (`_workspace.scss`, `_code.scss`,
`_panel.scss`), not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkspaceBootstrapper` | The lazy module import the web app's `main.tsx` lists. |
| `WorkspaceModule` | `name: "workspace"`. What every project module depends on. |
| `IWorkspaceConfiguration` | What a project's `configure` resolves: `registerProject(project)`. |
| `IProject` | A project: its `id` (its address, `/project/<id>`), `title` (its manifest entry), `order`, the `file` the editor shows, the `output` lines running it prints, and `preview()`, which loads what it draws. |
| `IProjectFile` | The file the editor shows: its `name` (the tab's label) and `source`. |
| `IPreviewModule` | What `preview()` answers: a module whose `default` is the component the Preview tab draws, as `import("./components/preview")` gives it. |

The services and components are the workspace's own and are not exported.

## How it works

- **`WorkspaceModule.configure` calls `await next()` before anything else.** shrub's `next` is one iterator over every
  loaded module, so every module after the workspace (every project, since they depend on it) configures, and so
  registers, before the call returns. Only then does the workspace register its area with the workbench: a Manifest
  section with a link per project, in `order` (unordered ones last), and the `project/:id` route. The workbench
  builds its router after that, so the route is in place.
- `ProjectService` holds the projects; `registerProject` rejects an id already taken. The route's `Project`
  component looks its id up there and draws the workbench's `NotFound` for an id no project has. Otherwise it draws
  an `Editor`, **keyed by the project's id**, so opening another project starts its editor afresh.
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

`workspace-project`, `workspace-project__file` (the open file's tab), `workspace-project__run`, `workspace-code`,
`workspace-panel`, `workspace-panel__output` and `workspace-panel__preview` (its tabs, `role="tab"`),
`workspace-panel__body` (`role="tabpanel"`). They are for tests; styling is by the BEM classes `@common/ui` defines
(`workspace__run`, `code__token--keyword`, `panel__tab--open`, `panel__line--command`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's and the shared packages' source
through the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile.

- `project-service.test.ts`: manifest order, finding by id, duplicate ids.
- `run-service.test.ts`, on fake timers: printing a line at a time then finishing, the changes raised, starting
  over without leaving a timer behind, a project that has not run.
- `highlight-service.test.ts`: a declaration, a string holding capitals, doc-comment lines.
- `project.test.ts` draws the route in a memory router over the real services: the open file's tab and numbered
  lines, both tabs' hints before a run, a run printing its output and then showing the preview, and not-found for an
  unknown id.

The `await next()` ordering needs the whole module loader, so it is checked in the browser rather than here.
