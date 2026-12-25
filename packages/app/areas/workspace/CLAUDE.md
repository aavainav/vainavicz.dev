# `@areas/workspace`

The IDE every project opens in. Projects plug into it the way areas plug into the workbench: each is a shrub module
(`@projects/*`) that registers itself through `IWorkspaceConfiguration.registerProject`. The workspace adds two
sections to the explorer: **Workspace**, with `overview.md`, the site's front page at `/`, and **Manifest**, a link
per project. It opens a project at `/project/:id`, under a tab strip (overview.md and every project opened), as a
split: on the left its file, highlighted -- how the project's app is set up to run, which the visitor can edit where the
project says so -- and on the right its **preview**, what it draws, running the file as the visitor has it.

Module dependencies: `WorkbenchModule`. Package dependencies: `@app/devtools` (`IDevtoolsConfiguration`,
`IStatusService`), `@app/workbench`, `@common/event-emitter`, `@common/module-loader` (`IModuleBootstrapper`),
`@common/react`, `@shrub/core`, `react-router`, `sucrase` (which compiles an edit for its preview to run), `zod`. Its styles are `@common/ui`'s (`_workspace.scss`,
`_overview.scss`, `_code.scss`), not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkspaceBootstrapper` | The bootstrapper the web app's `main.tsx` lists (`@common/module-loader`'s `IModuleBootstrapper`): its module's name, `workspace`, and the lazy import of it. |
| `WorkspaceModule` | `name: "workspace"`. What every project module depends on. |
| `IWorkspaceConfiguration` | What a project's `configure` resolves: `registerProject(project)`, which a project can call at any time; the workspace lists it from then on. |
| `IProject` | A project: its `id` (its address, `/project/<id>`), `title` (its manifest entry), `kind`, `note` (what it does, in a sentence, under its title in the manifest), `order`, the `file` the editor shows, and `preview()`, which loads what it draws beside it. |
| `ProjectKind` | What a project is: `"app" \| "demo" \| "dep" \| "lib" \| "site"`, `"demo"` being a demo of something the site does (the records bot), and `"dep"` a dependency the site is built on, written by someone else (`@shrub/core`). The overview's manifest shows it as it is, beside the project's name. |
| `IProjectFile` | The file the editor shows: its `name` (the tab's label, `<project>/main.tsx`), `source`, and whether it is `editable`, set when the project's preview runs what the visitor writes. |
| `IPreviewModule` | What `preview()` answers: a module whose `default` is the component the preview draws, as `import("./components/preview")` gives it. |
| `IProjectPreviewProps` | What that component is drawn with: `source`, the project's file as the visitor has it, as written or edited. A preview that runs no code takes none. |
| `PreviewFrame` / `IPreviewFrameProps` | A preview page built elsewhere, framed, that runs the visitor's edits: see *Preview frames* below. A project's preview draws it with the page's `address`, the `source` it was given, its file as `written`, and a `title`. |
| `ICompileService` / `CompileService` | Compiles an edit for a preview page to run: `compile(source)`. Exported so a project's tests can register it under a `PreviewFrame`. |
| `IProjectService` / `ProjectService` | Holds the projects: `getProject(id)`, `getProjects()`, `registerProject(project)`, and `onRegistered`, raised with each project as it registers. Exported so vainavicz.dev's chart can link a project's module to its page. |
| `IRecordService` / `RecordService` | What a preview page's audit records reach the site through, as a host's server is handed a report's history: `receive(records)` hands a batch on, and `onReceived` raises it, unchecked and as it came, a record sent twice raised twice. It keeps none. Exported so the records bot can listen, and a project's tests can register it under a `PreviewFrame`. |

The other services and components are the workspace's own and are not exported.

## How it works

- **`WorkspaceModule.configure` registers its two areas with the workbench at once**, without waiting for `next()`:
  `workspace`, the Workspace section with `overview.md` and the index route (`/`), and `manifest`, the Manifest
  section with a link per project, in `order` (unordered ones last), and the `project/:id` route. One module can own
  two areas because an area is a section of the explorer and its route. The workbench draws an area's route from the
  moment it registers (its `CLAUDE.md`). A route loads its page lazily, `load: () => import("./components/overview")`.
- **The manifest follows the projects.** It starts with those registered so far (none: every project depends on the
  workspace, so configures after it), and as each registers (`IProjectService.onRegistered`) the workspace hands the
  workbench the links again, in `order` (`IWorkbenchConfiguration.setMenuItems`). The area's route stays as it was,
  so a project's page already open stays mounted. So a project can register at any time, and is listed from then on.
- **Ahead of its areas, it registers three of its services' events with the devtools' log**
  (`IDevtoolsConfiguration.registerEvent`, the devtools' `CLAUDE.md`, *Events*): `IProjectService.onRegistered`, as
  the project's id; `IRecordService.onReceived`, as `1 record` or `<n> records`; and `ITabService.onChanged`, as the
  ids of the projects in tabs, or `overview.md alone`. **First, and in that order**, as the log has to be each event's
  first listener to hear a cause before its effect: the records bot listens to `onReceived` from the moment it is
  made, in its `configure`, after the workspace's; and the tab service listens to `onRegistered` from the moment it is
  made, which registering its own event does, so the projects' event goes before it. Registered otherwise, the log
  would put the bot's `records-bot-changed` ahead of the `records-received` that caused it, or a `tabs-changed` ahead
  of the `project-registered` that brought its tab back.
- **`Overview` is the site's front page**: the tab strip, then the orbits, who built the site, a thin
  uppercase headline and the manifest again, a row per project in `order`: its number (its place in the list, `01`),
  its title with its `note` under it, and its `kind` as written, each linking to its file; then the stack, numbered the
  same way, a row per tool with what the site does with it under its name. A phone leaves the notes out, and puts a
  row's number, and a project's kind, on a line above its name, which would not fit beside them. The headline and lede say the site is built as
  modules, the way its projects are.
- **`Orbits` is the overview's drawing**, drawn from the projects (an SVG, 640 by 160 units drawn at most 960 by
  240px, half again as big as its units, and as tall as its width allows on a narrower page, hidden from screen
  readers, since the manifest says the same): the workbench a sun half off the left edge, the workspace a planet on
  its dashed orbit, and each project a moon on a ring of its own round the workspace, in `order`, named and numbered
  down a column to the right, a line from each moon to its name. However many projects there are, their rings spread
  evenly from 44 to 140 units across (half that down, as they're seen at a slant), their moons from the first ring's
  far side round to the last's near side, and their names down the column, so a project registered adds a ring and
  the drawing keeps its size.
- `ProjectService` holds the projects; `registerProject` rejects an id already taken, and raises `onRegistered` with
  the project. **The pages follow the projects**: `Overview` and the route's `Project` component keep them in state,
  follow `onRegistered` and read them again once they listen, so a project registered after a page is drawn shows up
  there. `Project` looks its id up among them and draws the workbench's `NotFound` for an id no project has, until
  one registers with it. Otherwise it draws an `Editor`, **keyed by the project's id**, so opening another project
  starts its editor afresh.
- **`TabService` holds the editor's tabs**: the projects opened, in the order they opened (`open` leaves a project
  already in a tab where it is; `close` takes one out), raising `onChanged` with each change. overview.md's tab is
  always there, so it is not among them. The ids are kept in session storage (`IStorageService`, key `tabs`, checked
  with `tabsSchema`), so a reload keeps the tabs and a new visit starts with overview.md alone. An id that names no
  project is passed over **until its project registers**: the service follows `onRegistered`, and raises `onChanged`
  as a project a kept id names registers, so its tab comes back; an id the site no longer has stays passed over.
- **`Tabs` is the strip both pages draw**: overview.md's tab, then a tab per project in `TabService`, following its
  `onChanged` and reading the tabs again once it listens, the one in the editor open (`projectId`, or overview.md's
  without one). A tab is a `NavLink` to its page, and a project's has a × that closes it. **Closing the open tab opens
  the one to its left**: the project before it, or overview.md at `/`. `Editor` opens its project's tab as it is drawn,
  so a project opened from the explorer or the overview gets one.
- **Each page tells the devtools' status bar what it is** (`IStatusService.setEntries`), and clears that as it
  goes: the overview `overview.md` and `Markdown`, a project its file's name and `<n> lines · TypeScript`.
- **`Editor` draws a project as a split** under the tab strip: its file (`Code`) on the left, and its preview
  (`Preview`, in `#workspace-preview`) on the right, each half the width; a screen under 900px puts the preview under
  the file. A project's file is the entry of its app -- what a host writes to set it up and run it -- so the left shows
  how the right is made.
- **A file the project marks `editable` takes the visitor's edits.** `Editor` holds the file as edited, which the
  colours, the line numbers, the status bar's count and the preview all follow, and draws a bar above it
  (`workspace__bar`): `Editable` or `Edited`, and Reset, which puts the file back as written (dimmed until there is an
  edit). A file not marked takes no edit, even one kept for it.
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
  loading, and draws it with the file as the visitor has it (`source`). A project's preview loads as its page opens,
  in a chunk of its own (`atom-forms-preview`).
- `HighlightService` colours TypeScript and JSX the way an editor does, in one pass over the whole file
  (`tokenPattern`), so a `/* */` comment or a template string can run over lines; it then splits the tokens at each
  line's end, and joins pieces of a kind side by side (`={{`). The kinds (`TokenKind`):
  - `comment`: `//` to the line's end, after code too, or `/* */`;
  - `string`: in `"`, `'` or a template, whose `${}` stays part of it;
  - `keyword`: TypeScript's own words (`keywords`), never after a `.`, so `module.default` is a member;
  - `literal`: a number, `true`, `false`, `null` or `undefined`;
  - `property`: a name just before `:` or `?:` (an object's key, a member, a parameter), a string before `:` (a key in
    quotes), or a name just before `=` but not `==` or `=>` (a JSX attribute, dashes and all);
  - `type`: a word starting with a capital, a JSX component's name among them;
  - `function`: a name just before `(`, after any type arguments (`get<IThemeService>(`);
  - `punctuation`: brackets and operators;
  - `plain`: whatever else, the spaces between and the names of values.

  A regular expression isn't told from a division, so its slashes are punctuation; none of the projects' files has
  one. `Code` draws each line as a number (hidden from screen readers) and a `<code>` of `code__token--<kind>` spans; a
  line too long for its half wraps.
- A project whose preview is a page built elsewhere (atom.forms', from `public/previews/`) draws a `PreviewFrame`.

## Preview frames

`PreviewFrame` frames a preview page built elsewhere and runs the file as the visitor has it: **the page as built while
the file is as written, else their edit, run in the page as a sandbox** (atom.forms' `02-preview/CLAUDE.md`, *The
sandbox*). A bar above it (`workspace__bar`, level with the file's) says what it shows: `As written`, `Updating…`
from the first key until an edit is on show, `Your edit`, or `Error`.

- **An edit runs once typing pauses for 600ms**, as each run loads the page afresh, too much for every key.
  `CompileService` compiles it (sucrase: TypeScript and JSX to JavaScript whose imports are `require` calls and
  whose JSX calls `react/jsx-runtime`; types are dropped, not checked, and an import whose name goes unused is dropped
  as TypeScript drops it). **sucrase loads the first time something is compiled**, in a chunk of its own (`sucrase`),
  so a visitor who never edits never downloads it, unless they open vainavicz.dev, whose chart compiles its file
  even as written (its `CLAUDE.md`, *The chart*).
- **The run loads behind the frame on show**: a new frame of the page at `?sandbox&theme=<the site's theme>`, laid out
  at full size but hidden (`workspace__frame--pending`). It is sent `{ type: "run", code }` when it says `waiting`,
  and **takes the shown frame's place when it says `ran`**, so the preview never blanks between runs. A newer edit
  takes the place of a run still loading. Each frame is drawn under a key of its own, so it loads once and keeps its
  page as it goes from hidden to shown.
- **What goes wrong shows under the bar** (`workspace__problem`, a live region, in the theme's `error` colour): an
  edit that doesn't compile, with its line and column, or what the page reports. A run that fails before it has drawn
  is dropped, so the last good preview stays; an error once a run is on show leaves it there.
- **Back as written** (Reset, or an edit undone), the page as built comes back at once, without the pause.
- **Day or night is the site's**: each frame opens in the theme the site is in (`?theme=`), its address never changing
  after that; each change of theme is posted to every frame (`{ type: "theme", theme }`), and a frame's
  `{ type: "ready" }` is answered with the theme. Messages go only to the site's own origin, and only those from one
  of its frames' windows count, checked with `frameMessageSchema` (zod).
- **A report's audit records go on to `IRecordService`**: a frame's `{ type: "audit", records }`, from the frame on
  show or one loading behind it, since a run opens its report before it has drawn (atom.forms' `02-preview/CLAUDE.md`,
  *The audit history*). The message is checked as a list; each record is checked by what reads it, which alone knows
  what it reads. A visitor's edit runs in the frame and could send records of its own; they reach only that visitor's
  page.

## Element ids

`workspace-tabs` (the tab strip), `workspace-tabs__overview` and `workspace-tabs__<project id>` (its tabs),
`workspace-overview`, `workspace-overview__manifest` (its list of projects), `workspace-overview__stack` (its list of
tools), `workspace-project`, `workspace-code` and `workspace-preview` (the split's two halves), `workspace-code__input`
(the box the visitor edits in), `workspace-reset` (the file bar's Reset), and a preview frame's
`workspace-preview__status` (what its bar says it shows) and `workspace-preview__problem` (what went wrong). They are for tests; styling is by the BEM classes
`@common/ui` defines (`workspace__tab--open`, `workspace__tab-close`, `workspace__split`, `workspace__bar`,
`workspace__reset`, `workspace__preview`, `workspace__frame`, `workspace__frame--pending`, `workspace__problem`,
`workspace__hint`, `overview__project`, `code__input`, `code__token--keyword`, ...).
The explorer's sections are the workbench's: `workbench-explorer__workspace` and `workbench-explorer__manifest`.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the devtools', the workbench's and the shared packages'
source through the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile.

- `module.test.ts` configures `WorkspaceModule` as the loader does, over real services, with the devtools' and the
  workbench's configurations faked to record what they are handed: its events registered projects first, then
  records, then tabs; its two areas registered at once, the manifest with no projects yet; and the manifest's links
  handed to the workbench again as each project registers, in `order`.
- `project-service.test.ts`: manifest order, finding by id, duplicate ids, and each project raised as it registers.
- `compile-service.test.ts`, with sucrase itself: imports as `require` calls, JSX through `react/jsx-runtime`, types
  dropped and a top-level await kept; code that doesn't parse rejected with its line and column.
- `record-service.test.ts`: each batch raised as it came, a record handed twice raised twice.
- `preview-frame.test.ts` draws a `PreviewFrame` over a real theme service, a real record service and a compile
  service whose `compile` is watched (it answers `compiled <the file>`), with fake timers for the pause alone: the
  page as built in the site's theme; each theme change posted without loading the page again; `ready` answered, and
  messages from another window or that aren't one passed over; an edit compiled once the pause passes, loaded hidden
  as a sandbox, sent its code as it waits and shown once it has run; a newer edit taking the place of a run still
  loading; a compile error, and an error before a run has drawn, each keeping the page on show; an error once an edit
  is on show leaving it there; the page as built back at once when the file is as written again; and the audit
  records each frame sends handed on, the one loading behind too, with those from another window, or not a list,
  passed over.
- `draft-service.test.ts`: nothing for a file never edited, an edit once kept, removing one and keeping the others,
  the edits kept for the session, and a kept value that isn't edits by project passed over.
- `code-input.test.ts` draws the box alone, its `onChange` watched: Tab putting four spaces in at the cursor, Enter
  keeping the indent, Escape then Tab leaving the box untouched, and the edit going through `execCommand` where there
  is one (the test gives jsdom one, and takes it away after).
- `highlight-service.test.ts`: an import; a call, and a member's call with type arguments; an object's keys, quoted
  or not, apart from their values; every way of writing a number; a JSX tag and its attributes, a dashed one among them;
  an optional member and a parameter as keys; `==`, `=>`, a ternary's colon and a member named `default` taken for
  none of those; a comment after code and one over lines; a template over lines and a string in single quotes; a
  class's declaration with its doc comment; and a line kept for every line, an empty one empty.
- `tab-service.test.ts`: tabs in the order they opened, a project opened again keeping its place, closing, the
  changes raised, and the tabs kept for the session (an id no project has now, or a kept value that isn't a list of
  ids, passed over); and a kept tab given back when its project registers after the tabs were read, raising the tabs,
  with nothing raised for a project in no tab.
- `draw-workspace.ts` is the page tests' helper, not a test: `drawWorkspace(path, projects, change)` draws the
  overview (`/`) and the project route (`/project/:id`) in a memory router over the real services, and answers the
  `container`, the `projectService` (for a project that registers after the draw), the `router` and the
  `statusService` the pages set their entries on. `change`, if given, is made with the project service by a
  `ChangeFirst` drawn just before each page. A module status service with no module loading is registered, so the
  workbench's `NotFound` draws itself rather than its skeleton. Each page test clears `sessionStorage` after itself,
  since the tabs and the edits are kept there.
- `change-first.ts` is another helper, a copy of the workbench tests' own: `ChangeFirst`, drawn just before the
  component under test, makes a change as its effect runs, after that component's first draw and before it listens.
  `tabs.test.ts` draws it to check `Tabs` reads the tabs again once it listens, and `overview.test.ts`, through
  `drawWorkspace`'s `change`, to check the overview reads the projects again.
- `project.test.ts`: the open file's tab and numbered lines; an editable file typed over, its colours, numbers, status
  entries and bar following; an edit kept when the editor is drawn again, and Reset putting the file back; a file
  that isn't editable left with no box, no bar and no edit; its status entries, the preview drawn beside the file,
  and drawn with the file as the visitor has it as they type, not-found for an unknown id, a project that registers
  after its page was drawn opened in place of not-found, and its status entries cleared when the visitor moves on. It
  types as a browser does, through the textarea's own `value` setter and an `input` event, since React tracks the
  value it last set.
- `overview.test.ts`: the manifest's rows (number, title, kind and link) in `order` rather than the order the
  projects registered in, the drawing's moons named and numbered in that order and their rings spread to the last, the
  stack's rows, its status entries, a row opening its project's file, a project that registers after the overview was
  drawn listed in the manifest and the drawing, in order, and one registered after its first draw but before it
  listened.
- `tabs.test.ts`: a tab per project opened after overview.md's with the editor's open, the tabs kept on the overview,
  closing the open tab (to the one on its left, or overview.md for the last), and closing another tab leaving the editor
  where it is; and, drawn alone, a tab opened after its first draw but before it listened.
