# `@areas/workspace`

The IDE every project opens in. Projects plug into it the way areas plug into the workbench: each is a shrub module
(`@projects/*`) that registers itself through `IWorkspaceConfiguration.registerProject`. The workspace adds two
sections to the explorer: **Workspace**, with `overview.md`, the site's front page at `/`, and **Manifest**, a link
per project. It opens a project at `/project/:id`, under a tab strip (overview.md and every project opened), as a
split: on the left its file, highlighted -- how the project's app is set up to run, which the visitor can edit where the
project says so -- and on the right its **preview**, what it draws.

Module dependencies: `WorkbenchModule`. Package dependencies: `@app/workbench`, `@common/event-emitter`,
`@common/react`, `@shrub/core`, `react-router`, `zod`. Its styles are `@common/ui`'s (`_workspace.scss`, `_overview.scss`,
`_code.scss`), not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkspaceBootstrapper` | The lazy module import the web app's `main.tsx` lists. |
| `WorkspaceModule` | `name: "workspace"`. What every project module depends on. |
| `IWorkspaceConfiguration` | What a project's `configure` resolves: `registerProject(project)`. |
| `IProject` | A project: its `id` (its address, `/project/<id>`), `title` (its manifest entry), `kind`, `order`, the `file` the editor shows, and `preview()`, which loads what it draws beside it. |
| `ProjectKind` | What a project is: `"app" \| "dep" \| "lib" \| "site"`, `"dep"` being a dependency the site is built on, written by someone else (`@shrub/core`). The overview's manifest shows it as it is, beside the project's name. |
| `IProjectFile` | The file the editor shows: its `name` (the tab's label, `<project>/main.tsx`), `source`, and whether it is `editable`, set when the project's preview runs what the visitor writes. |
| `IPreviewModule` | What `preview()` answers: a module whose `default` is the component the preview draws, as `import("./components/preview")` gives it. |

The services and components are the workspace's own and are not exported.

## How it works

- **`WorkspaceModule.configure` calls `await next()` before anything else.** shrub's `next` is one iterator over every
  loaded module, so every module after the workspace (every project, since they depend on it) configures, and so
  registers, before the call returns. Only then does the workspace register its two areas with the workbench:
  `workspace`, the Workspace section with `overview.md` and the index route (`/`), and `manifest`, the Manifest
  section with a link per project, in `order` (unordered ones last), and the `project/:id` route. One module can own
  two areas because an area is a section of the explorer and its route. The workbench builds its router after that,
  so the routes are in place.
- **`Overview` is the site's front page**: the tab strip, then the orbits, who built the site, a thin
  uppercase headline and the manifest again, a row per project in `order`: its number (its place in the list, `01`),
  its title, and its `kind` as written, each linking to its file. The headline and lede say the site is built as
  modules, the way its projects are.
- **`Orbits` is the overview's drawing**, drawn from the projects (an SVG, 640 by 130 units, hidden from screen
  readers, since the manifest says the same): the workbench a sun half off the left edge, the workspace a planet on
  the innermost orbit, and each project a body on an orbit of its own, in `order`, named, high and low in turn. However
  many projects there are, their orbits spread evenly from 290 to 530 units, so a project registered adds a body and
  the drawing keeps its width.
- `ProjectService` holds the projects; `registerProject` rejects an id already taken. The route's `Project`
  component looks its id up there and draws the workbench's `NotFound` for an id no project has. Otherwise it draws
  an `Editor`, **keyed by the project's id**, so opening another project starts its editor afresh.
- **`TabService` holds the editor's tabs**: the projects opened, in the order they opened (`open` leaves a project
  already in a tab where it is; `close` takes one out), raising `onChanged` with each change. overview.md's tab is
  always there, so it is not among them. The ids are kept in session storage (`IStorageService`, key `tabs`, checked
  with `tabsSchema`), so a reload keeps the tabs and a new visit starts with overview.md alone; an id that names no
  project now is passed over.
- **`Tabs` is the strip both pages draw**: overview.md's tab, then a tab per project in `TabService`, the one in the
  editor open (`projectId`, or overview.md's without one). A tab is a
  `NavLink` to its page, and a project's has a × that closes it. **Closing the open tab opens the one to its left**:
  the project before it, or overview.md at `/`. `Editor` opens its project's tab as it is drawn, so a project opened
  from the explorer or the overview gets one.
- **Each page tells the workbench's status bar what it is** (`IStatusService.setEntries`), and clears that as it
  goes: the overview `overview.md` and `Markdown`, a project its file's name and `<n> lines · TypeScript`.
- **`Editor` draws a project as a split** under the tab strip: its file (`Code`) on the left, and its preview
  (`Preview`, in `#workspace-preview`) on the right, each half the width; a screen under 900px puts the preview under
  the file. A project's file is the entry of its app -- what a host writes to set it up and run it -- so the left shows
  how the right is made.
- **A file the project marks `editable` takes the visitor's edits.** `Editor` holds the file as edited, which the
  colours, the line numbers and the status bar's count all follow, and draws a bar above it: `Editable` or `Edited`,
  and Reset, which puts the file back as written (dimmed until there is an edit). A file not marked takes no edit,
  even one kept for it.
- **`DraftService` keeps the edits for the session**, by project id, in session storage (key `drafts`, checked with
  `draftsSchema`), so moving to another tab or reloading keeps them. An edit that puts the file back as written is
  removed rather than kept.
- **`CodeInput` is the box the visitor edits in**: a `<textarea>` laid over `Code`'s coloured lines, beside their
  numbers. Its own text is see-through, and it is as wide as the lines' text and wraps as they do (the font is
  monospaced), so each character sits on its colour and the caret and a selection fall where the code shows. Screen
  readers read the box, so `Code` hides the coloured copy from them. Tab puts in four spaces, Enter starts the new line
  at the indent of the one it breaks, and Escape then Tab leaves the box, a keyboard's way out. **Its edits go through
  `document.execCommand("insertText")`**: deprecated, but still the one edit a textarea's undo remembers; where it is
  missing (jsdom), the text is set straight in.
- `Preview` makes a `React.lazy` of the project's `preview` once (`useMemo`), inside a `Suspense` that says it is
  loading. A project's preview loads as its page opens, in a chunk of its own (`atom-forms-preview`).
- `HighlightService` splits code into tokens: strings, the keywords `async`, `await`, `class`, `const`, `export`,
  `false`, `from`, `if`, `implements`, `import`, `interface`, `new`, `readonly`, `throw`, `true` and `void`, types (a
  word starting with a capital, a JSX component's name among them), plain text between them, and comment lines: a
  `//` line, or a `/** */` that closes on the line it opens. It knows only what the projects' files use; a new keyword means adding
  it to `tokenPattern`. `Code` draws each line as a number (hidden from screen readers) and a `<code>` of
  `code__token--<kind>` spans; a line too long for its half wraps.
- A project whose preview is a page built elsewhere frames it, in a `workspace__frame` that fills the preview (as
  atom.forms does, from `public/previews/`).

## Element ids

`workspace-tabs` (the tab strip), `workspace-tabs__overview` and `workspace-tabs__<project id>` (its tabs),
`workspace-overview`, `workspace-overview__manifest` (its list of projects), `workspace-project`, `workspace-code`
and `workspace-preview` (the split's two halves), `workspace-code__input` (the box the visitor edits in) and
`workspace-reset` (the file bar's Reset). They are for tests; styling is by the BEM classes `@common/ui` defines
(`workspace__tab--open`, `workspace__tab-close`, `workspace__split`, `workspace__file-bar`, `workspace__reset`,
`workspace__preview`, `workspace__frame`, `workspace__hint`, `overview__project`, `code__input`,
`code__token--keyword`, ...).
The explorer's sections are the workbench's: `workbench-explorer__workspace` and `workbench-explorer__manifest`.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the workbench's and the shared packages' source
through the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile.

- `project-service.test.ts`: manifest order, finding by id, duplicate ids.
- `draft-service.test.ts`: nothing for a file never edited, an edit once kept, removing one and keeping the others,
  the edits kept for the session, and a kept value that isn't edits by project passed over.
- `code-input.test.ts` draws the box alone, its `onChange` watched: Tab putting four spaces in at the cursor, Enter
  keeping the indent, Escape then Tab leaving the box untouched, and the edit going through `execCommand` where there
  is one (the test gives jsdom one, and takes it away after).
- `highlight-service.test.ts`: an import line, a string holding capitals, a check that throws with `true` and
  `false`, a class's declaration with a doc comment, a comment line.
- `tab-service.test.ts`: tabs in the order they opened, a project opened again keeping its place, closing, the
  changes raised, and the tabs kept for the session (an id no project has now, or a kept value that isn't a list of
  ids, passed over).
- `draw-workspace.ts` is the page tests' helper, not a test: `drawWorkspace(path, projects)` draws the overview (`/`)
  and the project route (`/project/:id`) in a memory router over the real services, and answers the `container`,
  the `router` and the `statusService` the pages set their entries on. Each page test clears `sessionStorage` after
  itself, since the tabs and the edits are kept there.
- `project.test.ts`: the open file's tab and numbered lines; an editable file typed over, its colours, numbers, status
  entries and bar following; an edit kept when the editor is drawn again, and Reset putting the file back; a file
  that isn't editable left with no box, no bar and no edit; its status entries, the preview drawn beside the file,
  not-found for an unknown id, and its status entries cleared when the visitor moves on. It types as a browser does,
  through the textarea's own `value` setter and an `input` event, since React tracks the value it last set.
- `overview.test.ts`: the manifest's rows (number, title, kind and link) in `order` rather than the order the
  projects registered in, the drawing's bodies named in that order and their orbits spread to the last, its status
  entries, and a row opening its project's file.
- `tabs.test.ts`: a tab per project opened after overview.md's with the editor's open, the tabs kept on the
  overview, closing the open tab (to the one on its left, or overview.md for the last), and closing another tab
  leaving the editor where it is.

The `await next()` ordering needs the whole module loader, so it is checked in the browser rather than here.
