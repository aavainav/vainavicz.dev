# `@app/workbench`

The shell every area of the site plugs into, modelled on atom.workbench's: `WorkbenchModule` owns the routes and
renders the app, and each area is a shrub module that registers itself through `IWorkbenchConfiguration`. The shell
is a header (with a link to Adam's GitHub and the light/dark toggle), an explorer with a section for every area, an editor the current route
draws in, and a dock along the bottom, over dark's sky: a panel, closed until opened, over the status bar.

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
| `IWorkbenchConfiguration` | What an area's `configure` resolves: `registerArea`, `registerChildRoute`, `registerRoute`. |
| `IAreaService` / `AreaService` | Holds the areas; `getAreas()` answers them in menu order, unordered ones last. |
| `INavigationRegistrationService` / `NavigationService` | Checks a route has an index or a path, and hands it to `IReactRouterService`. |
| `IPanelService` / `PanelService` / `PanelTab` | Holds which of the panel's tabs is open (`"services"`), or `undefined` while it is closed: `tab`, `open(tab)`, `close()`, `toggle(tab)`, and `onChanged` raised with each change. See *Panel*. |
| `IServiceCatalogService` / `ServiceCatalogService`, `ICatalogEntry`, `Lifetime` | Lists the site's services as shrub registered them, for the bottom panel: `getEntries()`, each with its `key`, its `lifetime`, the keys of the services its constructor takes (`dependencies`), and whether shrub has made it yet (`isMade`). See *Service catalog*. |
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
- **`WorkbenchModule.configure`** registers the `workbench` route (`/`, the shell) and a `*` child of it (not found),
  then `await next()`, where every area registers. Only after that does it build the router, since react-router needs
  every route at creation. It renders `StrictMode > ServicesContext.Provider > RouterProvider`, so a route's
  components can `useService`.
- `registerArea` adds the area's route as a child of `workbench`, so the area draws inside the shell. An area's menu
  is its section of the explorer: the `title` is the section's heading and the `items` its links (`href`, `title`),
  so one area can list many (the workspace lists every project). Sections sit in menu `order`.
- Every route is lazy: `lazy: () => import("./components").then(module => ({ Component: module.default }))`.

## Status bar

- `StatusBar` runs along the bottom of the shell, under the explorer and the editor: deep space's signal
  (`● All modules loaded`, or, once one is switched off, how many of those that can be switched the page loaded:
  `● 4 modules loaded`), then what the open page says about itself, and at the far end the panel's toggle
  (`▴ Services`, `▾ Services` while open) and `© <year> Adam`. It is the last of the dock (see *Panel*), which sticks
  to the bottom of the window as the page scrolls, so it has the page's background.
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
- **The panel is closed until the visitor opens it**, from the status bar's toggle, which opens the Services tab or
  closes the panel if that tab is open; its `aria-expanded` says which. `IPanelService` holds the tab open, and the
  panel, the toggle and anything else follow its `onChanged`.
- Open, it is a strip of tabs, for now only Services, with how many services there are, and × at the far end to close
  it; under the strip, the open tab's body, scrolling within the panel, which is 320px tall (45% of the window on a
  short one). Closed, it is `hidden`.
- **The Services tab is a table of the service catalog** (see *Service catalog*): each service's key, its lifetime,
  the services its constructor takes (`—` for none) and whether it has been made (`● made`, or `○ not yet`, the row
  muted). It reads the catalog again each second while drawn, as shrub raises nothing when it makes a service, so a
  service made as the visitor goes about the site (a project's, once it is opened) is marked made. If the catalog
  can't be read it says so in one line, `workbench-panel__unread`, rather than drawing a table.
- **The tab open is kept for the session**, under the session key `panel`, so a reload (the control panel's Publish)
  leaves the panel as it was, and a new visit starts closed. Closing removes the key; a kept value that isn't a tab
  is passed over.

## Service catalog

- **@shrub/core has no public way to list what is registered**, so `ServiceCatalogService` reads what its
  `ServiceMap` keeps protected: `services`, each key's registration (its `scope`, and the class it is made from,
  `ctor`), and `instances`, what has been made; and `__dependencies`, which shrub's parameter decorators keep on each
  class, the injectable each constructor parameter takes, by position.
- **Reading the internals of a library that isn't the site's is a choice, made with care**: the site pins @shrub/core
  at 0.5.91; everything read is checked with zod, and anything that doesn't pass answers `undefined` rather than wrong
  entries; and `service-catalog-service.test.ts` runs against a real `ServiceMap`, so an update that changes what it
  reads fails there first.
- Entries come in the order registered: @shrub/core's own (`instantiation-service`, `service-collection`,
  `options-service`), then the control panel's instance, then module by module, in the order shrub configures them.
  Shrub doesn't record which module registered a service.
- Shrub raises nothing when it makes a service, so `isMade` is as of the call: read the entries again to see what has
  been made since.
- **The catalog is `@Scoped`, not a singleton**: it takes the service collection, which shrub registers scoped, and
  shrub lets only a scoped or transient service take a scoped one. The site makes no scopes, so there is one catalog,
  kept as a singleton would be. A singleton can't take it in its constructor; a component gets it with `useService`.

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
- `ThemeToggle` (the header's switch) keeps the theme in state, follows `onChanged` in an effect, and shows both
  options with the one on filled. Its `aria-label` names the theme a click switches to.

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

`<area>-<element>__<part>`, as in atom.workbench: `workbench`, `workbench-sky`, `workbench-header`, `workbench-header__brand`,
`workbench-header__github`, `workbench-header__theme`, `workbench-explorer`, `workbench-explorer__<area name>` (an area's section),
`workbench-editor`, `workbench-dock`, `workbench-panel`, `workbench-panel__tab-services`, `workbench-panel__services`,
`workbench-panel__close`, `workbench-panel__unread`, `workbench-status`, `workbench-status__services` (the panel's toggle),
`workbench-not-found`, `workbench-not-found__home`. They are for tests; styling is by the BEM
classes `@common/ui` defines (`workbench__header`, `workbench__explorer-title`, `theme-toggle__option--on`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the shared packages' source through the vitest
aliases; `oxc.decorator.legacy` lets the services' decorators compile. `area-service.test.ts` covers ordering, route
registration and duplicate names over a `fake` navigation service; `navigation-service.test.ts` registers routes on a
real router service; `service-catalog-service.test.ts` reads a real `ServiceMap` holding services of its own: every
service listed in the order registered, @shrub/core's own first, with its lifetime; the services each constructor
takes, in the order it takes them; which have been made, an instance at once and the rest as each is first asked for;
and nothing answered for a collection it can't read (no maps, a lifetime shrub doesn't have, a dependency that isn't an
injectable); `panel-service.test.ts` covers starting closed, opening, closing and toggling, each change raised once,
the tab kept for the session and removed on closing, and a kept value that isn't a tab passed over; `panel.test.ts`
draws the panel over a real panel service and a real catalog: hidden while closed, the Services tab selected with
its count once opened, and × closing it; `services-table.test.ts` draws the table over a real catalog of a few
services, on fake timers: its rows exactly, a service made since marked made a second later, and the line in place
of the table when the catalog can't be read; `workbench.test.ts` draws the shell in a memory router and checks the
explorer's sections and their links, not-found, the dock after the editor (the panel, hidden, over the status bar),
and the header's link to GitHub, opening in a new tab; `status-service.test.ts` covers starting empty and
setting entries; `status-bar.test.ts` draws the bar over a real status service, a real panel service and a real
control panel asked about the four projects that can be switched: the signal and copyright, the modules loaded
counted once one is switched off, a name kept that no bootstrapper asks about passed over, entries set before it was
drawn, entries following the service, and the toggle opening and closing the panel's Services tab;
`storage-service.test.ts` covers the JSON round trip, local and session kept apart, removing, values that
fail their schema or aren't JSON, and storage switched off; `theme-service.test.ts` covers the starting theme (stored,
a stored value that isn't a theme, else the system's), drawing, storing and `onChanged`, each test over one real
storage service; `theme-toggle.test.ts` clicks the switch; `sky-service.test.ts` checks the canvas is sized to its box
at the pixel ratio, and left clear in light; `sky.test.ts` draws the sky over a real sky service whose `draw` is
watched: drawn once mounted, again on a theme change and on a resize, and not after it is gone. jsdom has no canvas,
so the sky's drawing itself is checked in a browser. The panel, status bar, storage, theme and sky tests clear the
storage they use (and `data-theme`) after each test.
