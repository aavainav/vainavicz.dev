# `@areas/workspace`

The IDE every project opens in. Projects plug into it the way areas plug into the workbench: each is a shrub module
(`@projects/*`) that registers itself through `IWorkspaceConfiguration.registerProject`. The workspace lists them in
the explorer's Manifest section and opens a project's file in the editor at `/project/:id`: a tab strip with the
file's name, and the file's code, highlighted, in numbered lines. The code is read-only; running a project (Output
and Preview tabs under the code) comes next.

Module dependencies: `WorkbenchModule`. Package dependencies: `@app/workbench`, `@common/react`, `@shrub/core`,
`react-router`. Its styles are `@common/ui`'s (`_workspace.scss`, `_code.scss`), not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkspaceBootstrapper` | The lazy module import the web app's `main.tsx` lists. |
| `WorkspaceModule` | `name: "workspace"`. What every project module depends on. |
| `IWorkspaceConfiguration` | What a project's `configure` resolves: `registerProject(project)`. |
| `IProject` / `IProjectFile` | A project: its `id` (its address, `/project/<id>`), `title` (its manifest entry), `order`, and the `file` (`name`, `source`) the editor shows. |

The services are the workspace's own and are not exported.

## How it works

- **`WorkspaceModule.configure` calls `await next()` before anything else.** shrub's `next` is one iterator over every
  loaded module, so every module after the workspace (every project, since they depend on it) configures, and so
  registers, before the call returns. Only then does the workspace register its area with the workbench: a Manifest
  section with a link per project, in `order` (unordered ones last), and the `project/:id` route. The workbench
  builds its router after that, so the route is in place.
- `ProjectService` holds the projects; `registerProject` rejects an id already taken. The route's `Project`
  component looks its id up there and draws the workbench's `NotFound` for an id no project has.
- `HighlightService` splits code into tokens: strings, the keywords `class`, `export`, `implements` and `readonly`,
  types (a word starting with a capital), plain text between them, and whole doc-comment lines. It knows only what
  the projects' files use; a new keyword means adding it to `tokenPattern`.
- `Code` draws each line as a number (hidden from screen readers) and a `<code>` of `code__token--<kind>` spans.

## Element ids

`workspace-project`, `workspace-project__file` (the open file's tab), `workspace-code`. They are for tests; styling is
by the BEM classes `@common/ui` defines (`workspace__tabs`, `workspace__tab--open`, `code__line`,
`code__token--keyword`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's and the shared packages' source
through the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile. `project-service.test.ts`
covers manifest order, finding by id and duplicate ids; `highlight-service.test.ts` covers a declaration, a string
holding capitals, and doc-comment lines; `project.test.ts` draws the route in a memory router and checks the open
file's tab and numbered lines, and not-found for an unknown id. The `await next()` ordering needs the whole module
loader, so it is checked in the browser rather than here.
