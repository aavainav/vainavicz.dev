# `@app/workbench`

The shell every area of the site plugs into, modelled on atom.workbench's: `WorkbenchModule` owns the routes and
renders the app, and each area is a shrub module that registers itself through `IWorkbenchConfiguration`. The shell
is a header (with a link to Adam's GitHub and the light/dark toggle), an explorer with a section for every area, an
editor the current route draws in, and a dock along the bottom, over dark's sky: a panel, closed until opened, over the
status bar.

Module dependencies: `ControlPanelModule`, `ReactModule`, `ReactRouterModule`. Package dependencies:
`@app/control-panel`, `@common/event-emitter`,
`@common/react`, `@common/react-router`, `@shrub/core`, `react-router`, `zod`. Its styles are `@common/ui`'s, not its
own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the control panel, then the workbench and every area whose bootstrapper answers an import. The web app's `main.tsx` calls it. |
| `IModuleBootstrapper` / `ModuleImportFunction` | What every area exports: `() => () => import("./module").then(module => module.XModule)`, or `undefined` from the outer call to leave the area out. It is called with the control panel (`@app/control-panel`); one that can be switched off asks it: `controlPanel => controlPanel.ifOn("project-x", () => import(...))`. |
| `WorkbenchModule` | `name: "workbench"`. Registers the services below and the routes, then renders the app. |
| `IWorkbenchConfiguration` | What an area's `configure` resolves: `registerArea`, `registerChildRoute`, `registerEvent` (see *Events*), `registerRoute`. |
| `IAreaService` / `AreaService` | Holds the areas; `getAreas()` answers them in menu order, unordered ones last. |
| `IEventService` / `EventService` / `IEventEntry` | Logs the events the modules register: `entries`, the last 200, oldest first; `onLogged`, raised with each as it is logged; and `listen(service, event, describe)`. See *Events*. |
| `INavigationRegistrationService` / `NavigationService` | Checks a route has an index or a path, and hands it to `IReactRouterService`. |
| `IPanelService` / `PanelService` / `PanelTab` / `ServicesView` | Holds which of the panel's tabs is open (`"events" \| "services"`), or `undefined` while it is closed: `tab`, `open(tab)`, `close()`, `toggle(tab)`, and `onChanged` raised with each change; and how the Services tab shows the services (`"graph" \| "table"`): `view`, `setView(view)`, and `onViewChanged`. See *Panel*. |
| `IServiceCatalogService` / `ServiceCatalogService`, `ICatalogEntry`, `Lifetime` | Lists the site's services as shrub registered them, for the bottom panel: `getEntries()`, each with its `key`, its `lifetime`, the keys of the services its constructor takes (`dependencies`), and whether shrub has created it (`isCreated`). See *Service catalog*. |
| `IServiceGraphService` / `ServiceGraphService` | Lays the catalog's entries out for the Services tab's graph: `layOut(entries)` answers them in columns, by level. See *Panel*. |
| `ISkyService` / `SkyService` | Draws deep space's sky on a canvas: `draw(canvas)`. |
| `IStatusService` / `StatusService` | Holds what the status bar says about the open page: `entries`, `setEntries(entries)`, and `onChanged` raised with each new list. |
| `IStorageService` / `StorageService` / `StorageLocation` | Keeps values in local or session storage, as JSON: `get(location, key, schema)`, `remove(location, key)`, `set(location, key, value)`. |
| `IThemeService` / `ThemeService` / `Theme` | Holds the theme (`"dark" \| "light"`): `theme`, `setTheme`, `toggleTheme`, and `onChanged` raised with each new one. |
| `IWorkbenchArea`, `IWorkbenchMenu`, `IWorkbenchMenuItem`, `IWorkbenchRoute` | The shapes an area registers. |
| `NotFound` | The editor's page for a path nothing answers, for an area that finds nothing at a path it does answer (`/project/<unknown id>`). |

## How it works

- **`start` loads in two phases, as atom.workbench's loads its session first**: `ControlPanelModule` on its own, whose
  services answer the control panel; then every bootstrapper is called with it, and the workbench and the areas whose
  bootstrappers answer an import load, with that same instance registered first. `WorkbenchModule` depends on
  `ControlPanelModule`, whose `tryRegister` leaves the instance in place, so the site's services answer the control
  panel the bootstrappers asked. See `@app/control-panel`'s `CLAUDE.md`.
- **The bootstrapper puts every area's import in the `dependencies` of one host module**, beside `WorkbenchModule`,
  because shrub types a lazy import only as a dependency. The host is `workbench-host`: shrub tracks modules by name
  and rejects one that depends on a module sharing its name. At load, shrub tries `new` on each function first and calls
  the ones that can't be constructed, so **an area's import must stay an arrow function**: a `function () {}` would
  be constructed instead of called. Each area's code downloads when the loader reaches it.
- **`WorkbenchModule.configure`** registers its own services' events (see *Events*), the `workbench` route (`/`, the
  shell) and a `*` child of it (not found), then `await next()`, where every area registers. Only after that does it
  build the router, since react-router needs every route at creation. It renders
  `StrictMode > ServicesContext.Provider > RouterProvider`, so a route's components can `useService`.
- `registerArea` adds the area's route as a child of `workbench`, so the area draws inside the shell. An area's menu
  is its section of the explorer: the `title` is the section's heading and the `items` its links (`href`, `title`),
  so one area can list many (the workspace lists every project). Sections sit in menu `order`.
- Every route is lazy: `lazy: () => import("./components").then(module => ({ Component: module.default }))`.

## Status bar

- `StatusBar` runs along the bottom of the shell, under the explorer and the editor: deep space's signal
  (`● All modules loaded`, or, once one is switched off, how many of those that can be switched the page loaded:
  `● 4 modules loaded`), then what the open page says about itself, and at the far end the panel's toggles, one per
  tab (`▴ Services` and `▴ Events`, each `▾` while its tab is open), and `© <year> Adam`. It is the last of the dock
  (see *Panel*), which sticks to the bottom of the window as the page scrolls, so it has the page's background.
- **The signal counts from the control panel** (`@app/control-panel`): the modules of its `names` not among those this
  page loaded `off`; a name kept that no bootstrapper asks about any more changes nothing. The switches only change as
  the page loads, so it reads them once rather than following them.
- **The page in the editor says what it is through `IStatusService`**, which any area can use: it sets its entries
  as it is drawn and clears them (`setEntries([])`) as it goes, in an effect, so moving between pages clears the old
  one's before the new one sets its own. A page that sets nothing (not-found) leaves only the signal.
- The page is drawn before the bar, so its effect sets its entries before the bar's effect listens; **`StatusBar`
  reads the entries again once it listens**, so it never misses the first page's.

## Panel

- **The shell's last row is a dock**, `workbench__dock`, holding `Panel` over `StatusBar`. The dock sticks to the
  bottom of the window, so an open panel stays in view as the page scrolls.
- **The panel is closed until the visitor opens it**, from one of the status bar's toggles, one per tab: each opens its
  tab, moves the panel to it from the other, or closes the panel if its tab is open; its `aria-expanded` says whether
  its tab is open. `IPanelService` holds the tab open, and the panel, the toggles and anything else follow its
  `onChanged`; the panel and the toggles read it again once they listen.
- Open, it is a strip of tabs, Services with how many services there are and Events with how many events are logged;
  at the strip's far end the open tab's tools (the Events tab has none) and × to close it; under the strip, the open
  tab's body, scrolling within the panel, which is 320px tall (45% of the window on a short one). Closed, it is
  `hidden`.
- **The Services tab shows the service catalog** (see *Service catalog*) as a table or as a graph, picked by the
  switch among its tools (`Table`, `Graph`, the view on show filled with the accent and `aria-pressed`). `ServicesTab`
  reads the catalog again each second while drawn, as shrub raises nothing when it creates a service, so a service
  created as the visitor goes about the site (a project's, once it is opened) is marked created in either view. If the
  catalog can't be read it says so in one line, `workbench-panel__unread`, in place of either.
- **Created, not loaded**: on this site a module is loaded, and every service listed belongs to one that is; a service
  is created, an instance of it, the first time something asks for it. So the panel says `created` or `not created`
  (not "not yet": some, such as `options-service`, never are), and a service created is marked in the purple (the
  accent, `$accent`, lavender in both themes, as the toggles fill their setting).
- **The table** lists each service's key, its lifetime, the services its constructor takes (`—` for none) and whether
  it has been created (`● created`, its ● in the purple, or `○ not created`, the row muted), in the order registered.
- **The graph** puts each service in a column by level, as vainavicz.dev's chart does modules: level 0 the services
  that take nothing, any other one level past the furthest of those it takes. Each service is a dot, filled in the
  purple once created and hollow until then (its name muted), with its name beside it, in ink; a dashed line runs from
  it to just past the name of each it takes, where a small mark ends it. While the graph is on show, a legend beside
  the switch says what the dots mean (`● created · ○ not created`, its ● in the purple); the table says it in words,
  and a narrow screen has no room, so neither shows it.
- **The layout is `ServiceGraphService`'s**, kept apart from the drawing so its rules are tested on their own; it is
  one of the services it lists. A key a service takes that isn't listed counts as nothing, and so does one that leads
  back round a loop, so the layout always ends (shrub refuses to make a loop anyway). **Each column is ordered so fewer
  lines cross**: every column after the first by the average row of those its services take, then the first by the
  average row of those that take each (those nothing takes last), then the rest again; equals keep the order
  registered.
- `ServicesGraph` turns columns into places: each column's dots past the longest name of the one before, with 240px
  between, and rows 24px apart. It works out a name's width from its length (JetBrains Mono at 11px is 6.6px a
  character) rather than measuring it, so the font's size in `_services-graph.scss` and `charWidth` go together. The
  graph is drawn at its own size and the panel's body scrolls round it, across on a phone. Names are outlined in the
  background's colour, so a line that skipped a level would stop short of the names it passed. For a screen reader it
  is one image, named for what it shows; the table lists the same.
- **The Events tab shows the event log** (see *Events*), newest first, so what the visitor just did is at the top:
  each event's time by the visitor's clock (`14:02:11`, a `<time>` of the moment), the service's key, the event's
  name, in the code view's colour for a name called, and what it carried in words; before any, a line saying so,
  `workbench-panel__no-events`. Opening the tab is itself an event, so its first row is the visitor's own click.
- **The panel holds the log's entries**, as its tab counts them: it follows `onLogged`, and reads them again once it
  listens, so it never misses one logged in between. `EventsLog` only draws them, keyed by each entry's `id`, which
  stays with it as newer ones arrive above it.
- **The tab open, and the view, are kept for the session**, under the session keys `panel` and `panel-view`, so a
  reload (the control panel's Publish) leaves the panel as it was, and a new visit starts closed, on the table.
  Closing removes `panel`; a kept value that isn't a tab, or a view, is passed over. The log isn't kept: a reload
  starts it afresh.

## Service catalog

- **@shrub/core has no public way to list what is registered**, so `ServiceCatalogService` reads what its
  `ServiceMap` keeps protected: `services`, each key's registration (its `scope`, and the class it is created from,
  `ctor`), and `instances`, what has been created; and `__dependencies`, which shrub's parameter decorators keep on each
  class, the injectable each constructor parameter takes, by position.
- **Reading the internals of a library that isn't the site's is a choice, made with care**: the site pins @shrub/core
  at 0.5.91; everything read is checked with zod, and anything that doesn't pass answers `undefined` rather than wrong
  entries; and `service-catalog-service.test.ts` runs against a real `ServiceMap`, so an update that changes what it
  reads fails there first.
- Entries come in the order registered: @shrub/core's own (`instantiation-service`, `service-collection`,
  `options-service`), then the control panel's instance, then module by module, in the order shrub configures them.
  Shrub doesn't record which module registered a service.
- Shrub raises nothing when it creates a service, so `isCreated` is as of the call: read the entries again to see what
  has been created since.
- **The catalog is `@Scoped`, not a singleton**: it takes the service collection, which shrub registers scoped, and
  shrub lets only a scoped or transient service take a scoped one. The site makes no scopes, so there is one catalog,
  kept as a singleton would be. A singleton can't take it in its constructor; a component gets it with `useService`.

## Events

- **Each module says which of its services' events are logged**, in its `configure`, through
  `IWorkbenchConfiguration.registerEvent`: the service (`ITabService`), how to pick the event off it
  (`tabService => tabService.onChanged`), and how to put what it carried in words (`describe`). The services don't
  change, the workbench never learns of another module's services, and a module switched off registers nothing.
- `registerEvent` makes the service, if nothing has yet, and hands its event to `IEventService.listen` under the
  service's key. Every service registered so far is made at the site's start anyway.
- **What is registered**: the workbench's panel (`panel-changed`, the tab or `closed`; `panel-view-changed`, the view),
  status bar (`status-changed`, its entries, or `cleared`) and theme (`theme-changed`); the workspace's records
  (`records-received`, `2 records`) and tabs (`tabs-changed`, the projects' ids, or `overview.md alone`); and the
  records bot's activity (`records-bot-changed`, `heard 2 · posted 1`).
- **`EventService` keeps the last 200**, oldest first, each an `IEventEntry`: when it was raised (`at`), what it carried
  in words (`detail`), which it is (`id`, counting from 1 since the page loaded), the event's own name (`name`, as its
  `EventEmitter` was named) and the service's key (`service`). They are kept in memory only, so a reload starts the
  log afresh. The panel's Events tab draws them (see *Panel*).
- **The log is each registered event's first listener**, so it hears a cause before anything that listens to it
  raises an effect. That holds only while a module registers an event before anything else of the site listens to it:
  the workspace registers `onReceived` before `await next()`, ahead of the records bot (its `CLAUDE.md`).
- **A `describe` that throws is logged as `(not described)`**: `@common/event-emitter` skips every listener after one
  that throws synchronously, and the log is first. The guard keeps the log from ever stopping what it logs.

## Storage

- **One `StorageService` covers both of the browser's stores**: each call names its location, `"local"` (kept between
  visits) or `"session"` (kept until the tab closes).
- Values are kept as JSON, and **`get` checks what it reads against a zod schema**: anything could have written the key
  (an older version of the site, devtools), so a value that isn't JSON or fails the schema answers `undefined`, as
  does a key with nothing under it.
- Storage the browser has switched off (or that is full) never throws: reads answer `undefined` and writes are
  ignored, so a caller only has to handle `undefined`.

## Theme

- **`ThemeService` starts in the theme the visitor last chose**, kept through `storageService` under the local key
  `theme` and checked with `themeSchema`, else the system's (`prefers-color-scheme`). `Theme` is inferred from that
  schema. It draws the page in the theme by setting `data-theme` on `<html>`, which `@common/ui`'s `_theme.scss`
  reads. It does that as it is constructed, so **`WorkbenchModule.configure` resolves it first**, before anything
  renders. Storage that is switched off is tolerated: the choice then lasts until the page closes.
- `setTheme` draws, stores and raises `onChanged`; setting the theme already on does nothing.
- `ThemeToggle` (the header's switch) keeps the theme in state, follows `onChanged` in an effect, reading the theme
  again once it listens, and shows both options with the one on filled. Its `aria-label` names the theme a click
  switches to.

## Sky

- **Dark's background is a sky drawn on a canvas**: `Sky`, the shell's first child, is a `<canvas>` fixed behind
  everything (`workbench__sky`), and `SkyService.draw(canvas)` paints it: three layers of stars for depth, many far
  and faint, fewer nearer, and a few bright, scattered across the whole window rather than tiled.
- **The same sky every time**: each layer draws from a seeded sequence of its own (Park and Miller's), with positions
  as fractions of the window and counts per million square pixels. So a reload draws the same sky, and a bigger window
  adds stars to each layer without moving the ones already there.
- It draws at the screen's pixel ratio, so it stays sharp; sizing the canvas clears it. **In light it draws nothing**,
  as the stars never showed there, and it never asks for a context.
- Its colours are the theme's: `--ui-star`, `--ui-star-accent` and `--ui-star-dim` in `@common/ui`'s `_theme.scss`,
  read from the canvas's computed style.
- `Sky` draws once it is mounted, again on the theme's `onChanged`, and again on a resize, at most once a frame
  (`requestAnimationFrame`); it stops listening when it goes.

## Differences from atom.workbench

- No session, login, API clients, gateways, forms, modals, toasts or cache: the site needs none of them.
- Not found draws inside the shell, not as a bare page.
- No module settings: nothing reads any yet.
- `AreaService` answers `getAreas()` in menu order in place of `getMenus`/`getArea`; names are not kebab-cased (no
  lodash), and a menu is a section of links rather than one link with an `icon` and `subtitle`.
- `NavigationService` only registers routes; `INavigationService` (`navigateTo`) comes back when an area needs it.

## Element ids

`<area>-<element>__<part>`, as in atom.workbench: `workbench`, `workbench-sky`, `workbench-header`,
`workbench-header__brand`, `workbench-header__github`, `workbench-header__theme`, `workbench-explorer`,
`workbench-explorer__<area name>` (an area's section), `workbench-editor`, `workbench-dock`, `workbench-panel`,
`workbench-panel__tab-services`, `workbench-panel__services`, `workbench-panel__tab-events`, `workbench-panel__events`,
`workbench-panel__no-events`, `workbench-panel__view-table`, `workbench-panel__view-graph`, `workbench-panel__close`,
`workbench-panel__unread`, `workbench-panel__graph`, `workbench-panel__links` (its lines and their ends),
`workbench-panel__service-<key>` (a service's dot and name), `workbench-status`, `workbench-status__services` and
`workbench-status__events` (the panel's toggles), `workbench-not-found`, `workbench-not-found__home`. They are for
tests; styling is by the BEM classes `@common/ui` defines (`workbench__header`, `workbench__explorer-title`,
`theme-toggle__option--on`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the shared packages' source through the vitest aliases;
`oxc.decorator.legacy` lets the services' decorators compile. `area-service.test.ts` covers ordering, route registration
and duplicate names over a `fake` navigation service; `event-service.test.ts` logs events of its own: nothing until one
is raised, each as it is raised (when, its detail, its number, its name and its service's key), several services' oldest
first, each raised as it is logged, the last 200 kept with their numbers, and a `describe` that throws logged as not
described without stopping the event's other listeners; `events-log.test.ts` draws the log of entries given: its
headings, its rows newest first with their times padded (built from local dates, so any timezone reads the same), each
time's moment, and the line before any event; `navigation-service.test.ts` registers routes on a real router service;
`service-catalog-service.test.ts` reads a real `ServiceMap` holding services of its own: every service listed in the
order registered, @shrub/core's own first, with its lifetime; the services each constructor takes, in the order it takes
them; which have been created, an instance at once and the rest as each is first asked for; and nothing answered for a
collection it can't read (no maps, a lifetime shrub doesn't have, a dependency that isn't an injectable);
`service-graph-service.test.ts` lays out entries of its own: levels (a service registered before one it takes, and one
past the furthest of two it takes), a column ordered so lines don't cross, those nothing takes last in the first column
with equals in the order registered, a key not listed counted as nothing, a loop and a service taking itself laid out,
and nothing for none; `panel-service.test.ts` covers starting closed, opening, closing and toggling (a tab's toggle
while the other is open moving to it), each change raised once, the tab kept for the session and removed on closing, a
kept value that isn't a tab passed over, and the view: the table until set, each change raised once, kept for the
session, and a kept value that isn't a view passed over; `panel.test.ts` draws the panel over a real panel service, a
real event service, a real catalog and a real graph service: hidden while closed, the Services tab selected with its
count once opened, the Events tab selected with its count and its rows newest first, the log followed as events are
logged (counted while the Services tab is open), the switch moving between the table and the graph with the legend (its
● marked for the purple) shown only with the graph, × closing it, and a tab and view set after its first draw but before
it listened; `services-tab.test.ts` draws the tab over a real catalog of a few services, on fake timers: the table or
the graph as asked, a service created since marked created a second later, and the line in place of either view when the
catalog can't be read; `services-table.test.ts` draws the table of entries given: its headings and rows exactly, the row
of a service not created muted, and the ● of each created one marked for the purple; `services-graph.test.ts` draws the
graph of entries given over a real graph service, its places exactly: each service in its level's column under the
level's heading, its name beside its dot, a line from each service to the end of each name it takes (none to a key not
listed) with one end mark per service taken, a service not created hollow and muted, and one image to a screen reader;
`workbench.test.ts` draws the shell in a memory router and checks the explorer's sections and their links, not-found,
the dock after the editor (the panel, hidden, over the status bar), and the header's link to GitHub, opening in a new
tab; `status-service.test.ts` covers starting empty and setting entries; `status-bar.test.ts` draws the bar over a real
status service, a real panel service and a real control panel asked about the four projects that can be switched: the
signal and copyright, the modules loaded counted once one is switched off, a name kept that no bootstrapper asks about
passed over, entries set before it was drawn, entries following the service, the Services toggle opening and closing its
tab, and the Events toggle opening its tab, the two moving the panel between them, and a tab opened after its first draw
but before it listened; `storage-service.test.ts` covers the JSON round trip, local and session kept apart, removing,
values that fail their schema or aren't JSON, and storage switched off; `theme-service.test.ts` covers the starting
theme (stored, a stored value that isn't a theme, else the system's), drawing, storing and `onChanged`, each test over
one real storage service; `theme-toggle.test.ts` clicks the switch, and shows a theme switched after its first draw but
before it listened; `sky-service.test.ts` checks the canvas is sized to its box at the pixel ratio, and left clear in
light; `sky.test.ts` draws the sky over a real sky service whose `draw` is watched: drawn once mounted, again on a theme
change and on a resize, and not after it is gone. jsdom has no canvas, so the sky's drawing itself is checked in a
browser. The panel, status bar, storage, theme and sky tests clear the storage they use (and `data-theme`) after each
test. `change-first.ts` is the tests' helper, not a test: `ChangeFirst`, drawn just before the component under test,
makes a change as its effect runs, after that component's first draw and before it listens, as the open page's effects
run before the dock's; the panel, status bar and theme toggle tests draw it to check each reads its value again once it
listens.
