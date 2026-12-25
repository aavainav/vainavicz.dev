# `@app/devtools`

The site's devtools, always on: the dock along the bottom of the site, holding a panel, closed until opened, over the
status bar, which opens it; and the log every module's events go to. `DevtoolsModule` is a module dependency of the
workbench's `WorkbenchModule`, so it loads first, and every module after it can register its events. The workbench
keeps the row the dock sits in (`workbench-dock`, `workbench__dock`) and draws `Dock` in it.

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@common/module-loader`
(`IModuleStatusService`, which the status bar's signal and the Modules tab follow), `@common/react`, `@shrub/core`,
`zod`; `@common/testing` for the tests. It imports nothing of the workbench's, which depends on it. Its styles are
`@common/ui`'s (`_panel.scss`, `_services-graph.scss`, `_status-bar.scss`), not its own.

## Exports

| Export | What it is |
| --- | --- |
| `DevtoolsModule` | `name: "devtools"`. Registers the services below, and in `configure` its own services' events (see *Events*). |
| `IDevtoolsConfiguration` | What a module's `configure` resolves to have its events logged: `registerEvent(service, toEvent, describe)`. See *Events*. |
| `Dock` | The panel over the status bar, for the workbench to draw in its last row. |
| `IEventService` / `EventService` / `IEventEntry` | Logs the events the modules register: `entries`, the last 200, oldest first; `onLogged`, raised with each as it is logged; and `listen(service, event, describe)`. See *Events*. |
| `IPanelService` / `PanelService` / `PanelTab` | Holds which of the panel's tabs is open (`"events" \| "modules" \| "services"`), or `undefined` while it is closed: `tab`, `open(tab)`, `close()`, `toggle(tab)`, and `onChanged` raised with each change. See *Panel*. |
| `IServiceCatalogService` / `ServiceCatalogService`, `ICatalogEntry`, `Lifetime` | Lists the site's services as shrub registered them, for the panel: `getEntries()`, each with its `key`, its `lifetime`, the keys of the services its constructor takes (`dependencies`), and whether shrub has created it (`isCreated`). See *Service catalog*. |
| `IServiceGraphService` / `ServiceGraphService` | Lays the catalog's entries out for the Services tab's graph: `layOut(entries)` answers them in columns, by level. See *Panel*. |
| `IServicesViewService` / `ServicesViewService` / `ServicesView` | Holds how the Services tab shows the services (`"graph" \| "table"`): `view`, `setView(view)`, and `onChanged` raised with each change. See *Panel*. |
| `IStatusService` / `StatusService` | Holds what the status bar says about the open page: `entries`, `setEntries(entries)`, and `onChanged` raised with each new list. |

The components other than `Dock` are the devtools' own and are not exported.

## Status bar

- `StatusBar` runs along the bottom of the site, under the explorer and the editor: deep space's signal, saying how
  the site's modules loaded, then what the open page says about itself, and at the far end the panel's toggles, one per
  tab (`▴ Services`, `▴ Events` and `▴ Modules`, each `▾` while its tab is open), and `© <year> Adam`. It is the last
  of the dock (see *Panel*), which sticks to the bottom of the window as the page scrolls, so it has the page's
  background.
- **The signal follows the modules' statuses** (`@common/module-loader`'s `IModuleStatusService`, which the loader
  registers before any module): `✕ 1 module failed` or `✕ <n> modules failed`, in the `error` colour
  (`status-bar__signal--failed`), once any has; else `◌ Loading modules` while any is loading; else `● All modules
  loaded`. An area or a project that fails takes down only the modules that need it, and the site keeps going, so the
  bar is there to say so. The mark is for the eye alone. The bar follows `onChanged`, which carries one module, by reading every
  entry again, and reads them again once it listens, so it never misses a module that loaded or failed in between.
- **The page in the editor says what it is through `IStatusService`**, which any area can use: it sets its entries
  as it is drawn and clears them (`setEntries([])`) as it goes, in an effect, so moving between pages clears the old
  one's before the new one sets its own. A page that sets nothing (not-found) leaves only the signal.
- The page is drawn before the bar, so its effect sets its entries before the bar's effect listens; **`StatusBar`
  reads the entries again once it listens**, so it never misses the first page's.

## Panel

- **`Dock` is the panel over the status bar.** The workbench draws it in its last row, which sticks to the bottom of
  the window, so an open panel stays in view as the page scrolls.
- **The panel is closed until the visitor opens it**, from one of the status bar's toggles, one per tab: each opens its
  tab, moves the panel to it from another, or closes the panel if its tab is open; its `aria-expanded` says whether
  its tab is open. `IPanelService` holds the tab open, and the panel, the toggles and anything else follow its
  `onChanged`; the panel and the toggles read it again once they listen.
- Open, it is a strip of tabs, Services with how many services there are, Events with how many events are logged and
  Modules with how many modules the loader has recorded; at the strip's far end the open tab's tools (only the
  Services tab has any) and × to close it; under the strip, the open
  tab's body, scrolling within the panel, which is 320px tall (45% of the window on a short one). Closed, it is
  `hidden`.
- **The Services tab shows the service catalog** (see *Service catalog*) as a table or as a graph, picked by the
  switch among its tools (`Table`, `Graph`, the view on show filled with the accent and `aria-pressed`).
  **`IServicesViewService` holds the view, apart from the panel**: `ServicesTools` draws the switch and the legend at
  the strip's end, and `ServicesTab` the view under it; each follows the service's `onChanged`, reading the view again
  once it listens, and the panel only places them while the tab is open. A reload starts on the table. `ServicesTab`
  reads the catalog again each second while drawn, as shrub raises nothing when it creates a service, so a service
  created as the visitor goes about the site (a project's, once it is opened) is marked created in either view, and
  one a module registers as its chunk lands is listed. If the catalog can't be read it says so in one line,
  `devtools-panel__unread`, in place of either.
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
  `devtools-panel__no-events`. Opening the tab is itself an event, so its first row is the visitor's own click.
- **The Modules tab shows how each of the site's modules loaded** (`@common/module-loader`'s `IModuleStatusService`,
  which the panel follows as the status bar does, reading every entry again at each change and once it listens), in
  the order the loader first heard of each: the main bundle's, then `main.tsx`'s bootstrappers. Each row is its name;
  its status, `● loaded` in the `ok` colour, `◌ loading` with the row muted, or `✕ failed in <step>` with the row in
  the `error` colour (the mark is for the eye alone); the modules it needs (`—` for none, or before it arrives), in the
  colour the Services table gives what a service takes; and when its chunk arrived, in seconds since the page started
  (`+0.31 s`; `—` for the main bundle's, one that came in another's chunk, or one yet to arrive). Under a module that
  failed, a row says what was thrown, in the `error` colour, and holds its stack behind a `Stack` disclosure (a
  `<details>`), when what was thrown had one. The tab has no tools: it shows whether each module loaded, and switches
  nothing.
- **The panel holds the log's entries**, as its tab counts them: it follows `onLogged`, and reads them again once it
  listens, so it never misses one logged in between. `EventsLog` only draws them, keyed by each entry's `id`, which
  stays with it as newer ones arrive above it.
- **Nothing of the panel is kept**: a reload starts it closed, on the table, and the log afresh.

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
  `options-service`), then `module-status-service`, an instance the loader registers before any module, then module by
  module, in the order the loader configures them, the devtools' first.
  Shrub doesn't record which module registered a service.
- Shrub raises nothing when it creates a service, so `isCreated` is as of the call: read the entries again to see what
  has been created since.
- **The catalog is `@Scoped`, not a singleton**: it takes the service collection, which shrub registers scoped, and
  shrub lets only a scoped or transient service take a scoped one. The site makes no scopes, so there is one catalog,
  kept as a singleton would be. A singleton can't take it in its constructor; a component gets it with `useService`.

## Events

- **Each module says which of its services' events are logged**, in its `configure`, through
  `IDevtoolsConfiguration.registerEvent`: the service (`ITabService`), how to pick the event off it
  (`tabService => tabService.onChanged`), and how to put what it carried in words (`describe`). The services don't
  change, and the devtools never learn of another module's services.
- `registerEvent` makes the service, if nothing has yet, and hands its event to `IEventService.listen` under the
  service's key. A module's services are made as it configures anyway: the main bundle's as the site starts, an
  area's or a project's as its chunk lands.
- **What is registered**: the devtools' own panel (`panel-changed`, the tab or `closed`), Services view
  (`services-view-changed`, the view) and status bar (`status-changed`, its entries, or `cleared`); the workbench's
  areas (`areas-changed`, their names, as each registers or its links change) and theme (`theme-changed`); the
  workspace's projects (`project-registered`, the project's id, as each registers), records (`records-received`,
  `2 records`) and tabs (`tabs-changed`, the projects' ids, or `overview.md alone`); and the records bot's activity
  (`records-bot-changed`, `heard 2 · posted 1`).
- **`EventService` keeps the last 200**, oldest first, each an `IEventEntry`: when it was raised (`at`), what it carried
  in words (`detail`), which it is (`id`, counting from 1 since the page loaded), the event's own name (`name`, as its
  `EventEmitter` was named) and the service's key (`service`). They are kept in memory only, so a reload starts the
  log afresh. The panel's Events tab draws them (see *Panel*).
- **The log is each registered event's first listener**, so it hears a cause before anything that listens to it
  raises an effect. That holds only while a module registers an event before anything else of the site listens to it:
  the workspace registers its events first in its `configure`: `onReceived` ahead of the records bot, which configures
  after it, and its projects' `onRegistered` ahead of its tab service, which listens from the moment it is made (its
  `CLAUDE.md`).
- **A `describe` that throws is logged as `(not described)`**: `@common/event-emitter` skips every listener after one
  that throws synchronously, and the log is first. The guard keeps the log from ever stopping what it logs.

## Element ids

`<area>-<element>__<part>`, as the workbench's: `devtools-panel`, `devtools-panel__tab-services`,
`devtools-panel__services`, `devtools-panel__tab-events`, `devtools-panel__events`, `devtools-panel__no-events`,
`devtools-panel__tab-modules`, `devtools-panel__modules`, `devtools-panel__view-table`, `devtools-panel__view-graph`,
`devtools-panel__close`, `devtools-panel__unread`, `devtools-panel__graph`, `devtools-panel__links` (its lines and
their ends), `devtools-panel__service-<key>` (a service's dot and name), `devtools-status`,
`devtools-status__services`, `devtools-status__events` and `devtools-status__modules` (the panel's toggles). They
are for tests; styling is by the BEM classes `@common/ui` defines (`panel__tab--open`, `status-bar__toggle`,
`services-graph__name`, ...). The row the dock sits in is the workbench's, `workbench-dock`.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the shared packages' source through the vitest
aliases; `oxc.decorator.legacy` lets the services' decorators compile. Some tests' data name the workbench's services
(`workbench-theme-service`, `workbench-storage-service`), as the site's own keys are the likeliest examples.

- `event-service.test.ts` logs events of its own: nothing until one is raised, each as it is raised (when, its
  detail, its number, its name and its service's key), several services' oldest first, each raised as it is logged,
  the last 200 kept with their numbers, and a `describe` that throws logged as not described without stopping the
  event's other listeners.
- `events-log.test.ts` draws the log of entries given: its headings, its rows newest first with their times padded
  (built from local dates, so any timezone reads the same), each time's moment, and the line before any event.
- `service-catalog-service.test.ts` reads a real `ServiceMap` holding services of its own: every service listed in
  the order registered, @shrub/core's own first, with its lifetime; the services each constructor takes, in the order
  it takes them; which have been created, an instance at once and the rest as each is first asked for; and nothing
  answered for a collection it can't read (no maps, a lifetime shrub doesn't have, a dependency that isn't an
  injectable).
- `service-graph-service.test.ts` lays out entries of its own: levels (a service registered before one it takes, and
  one past the furthest of two it takes), a column ordered so lines don't cross, those nothing takes last in the first
  column with equals in the order registered, a key not listed counted as nothing, a loop and a service taking itself
  laid out, and nothing for none.
- `panel-service.test.ts` covers starting closed, opening and closing, and toggling (a tab's toggle while the other is
  open moving to it); each change raised, and nothing when nothing changes.
- `services-view-service.test.ts` covers the table until the view is set; each change raised, and nothing when nothing
  changes.
- `panel.test.ts` draws the panel over a real panel service, a real event service, a real module status service, a
  real catalog, a real graph service and a real view service: hidden while closed, the Services tab selected with its
  count once opened, the Events tab selected with its count and its rows newest first, the log followed as events are
  logged (counted while the Services tab is open), the Modules tab selected with its count and its statuses following
  the modules', the tab's tools switching its body between the table and the graph, × closing it, and a tab opened
  after its first draw but before it listened.
- `modules-table.test.ts` draws the table of modules given: its headings and rows exactly (an arrival in seconds, `—`
  for no needs or no arrival), a module loaded in the ok colour and one loading muted; a module failed in the error
  colour with its step, and under it what was thrown and its stack in a closed `<details>`; and what was thrown
  without a stack when it had none.
- `services-tools.test.ts` draws the tools over a real view service: Table pressed and no legend until the view is
  set; the switch setting the view, with the legend (its ● marked for the purple) shown only with the graph; and a view
  set after its first draw but before it listened.
- `services-tab.test.ts` draws the tab over a real catalog of a few services and a real view service, on fake timers:
  the table, then the graph once the view is set to it, and a view set after its first draw but before it listened; a
  service created since marked created a second later; and the line in place of either view when the catalog can't be
  read.
- `services-table.test.ts` draws the table of entries given: its headings and rows exactly, the row of a service not
  created muted, and the ● of each created one marked for the purple.
- `services-graph.test.ts` draws the graph of entries given over a real graph service, its places exactly: each
  service in its level's column under the level's heading, its name beside its dot, a line from each service to the
  end of each name it takes (none to a key not listed) with one end mark per service taken, a service not created
  hollow and muted, and one image to a screen reader.
- `status-service.test.ts` covers starting empty and setting entries.
- `status-bar.test.ts` draws the bar over a real status service, a real module status service and a real panel
  service: the signal and copyright; the signal for every module loaded, and for modules loading; the signal following
  the statuses, counting the modules that failed in the error colour; a module failed after its first draw but before
  it listened; entries set before it was drawn, entries following the service, the Services toggle opening and
  closing its tab, and the Events toggle opening its tab, the two moving the panel between them, the Modules toggle
  opening its tab, and a tab opened after its first draw but before it listened.
- `change-first.ts` is the tests' helper, not a test, a copy of the workbench tests' own: `ChangeFirst`, drawn just
  before the component under test, makes a change as its effect runs, after that component's first draw and before
  it listens, as the open page's effects run before the dock's; the panel, status bar, Services tab and Services tools
  tests draw it to check each reads its value again once it listens.

That the dock sits after the editor, in the workbench's row, is checked in the workbench's `workbench.test.ts`.
