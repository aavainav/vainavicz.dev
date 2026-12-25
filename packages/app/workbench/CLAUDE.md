# `@app/workbench`

The shell every area of the site plugs into, modelled on atom.workbench's: `WorkbenchModule` owns the router and
renders the app, and each area is a shrub module that registers itself through `IWorkbenchConfiguration`. The shell
is a header (with a link to Adam's GitHub and the light/dark toggle), an explorer with a section for every area, an
editor each area's route draws in, and a row along the bottom, over dark's sky, holding the devtools' dock
(`@app/devtools`: a panel, closed until opened, over the status bar). It follows the areas as they register, so an
area can register at any time.

Module dependencies: `DevtoolsModule`, `ReactModule`, `ReactRouterModule`. Package dependencies: `@app/devtools`,
`@common/event-emitter`, `@common/module-loader` (which loads the site), `@common/react`, `@common/react-router`,
`@shrub/core`, `react-router`, `zod`. Its styles are `@common/ui`'s, not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench, which draws the site at once, then every area whose bootstrapper it is given (`@common/module-loader`'s `IModuleBootstrapper`) as its chunk lands, with `@common/module-loader`'s `ModuleLoader`. The web app's `main.tsx` calls it. |
| `IWorkbenchBootstrapperOptions` | What `start` is given: the `bootstrappers`. |
| `WorkbenchModule` | `name: "workbench"`. Registers the services below and its one route, then renders the app. |
| `IWorkbenchConfiguration` | What an area's `configure` resolves: `registerArea`, and `setMenuItems(name, items)`, which replaces an area's links as what it lists changes (the workspace's manifest, as projects register). An area registers its events with the devtools' `IDevtoolsConfiguration` instead. |
| `IAreaService` / `AreaService` | Holds the areas: `getAreas()` answers them in menu order, unordered ones last; `registerArea(area)` refuses a name already taken, or a route with neither an index nor a path; `setMenuItems(name, items)` replaces an area's links, keeping its place and its route, and refuses a name not registered; and `onChanged` is raised with every area, in menu order, as each registers or its links change. |
| `ISkyService` / `SkyService` | Draws deep space's sky on a canvas: `draw(canvas)`. |
| `IStorageService` / `StorageService` / `StorageLocation` | Keeps values in local or session storage, as JSON: `get(location, key, schema)`, `remove(location, key)`, `set(location, key, value)`. |
| `IThemeService` / `ThemeService` / `Theme` | Holds the theme (`"dark" \| "light"`): `theme`, `setTheme`, `toggleTheme`, and `onChanged` raised with each new one. |
| `IWorkbenchArea`, `IWorkbenchMenu`, `IWorkbenchMenuItem`, `IWorkbenchRoute`, `IRouteModule` | The shapes an area registers. A route is an `index` (the workbench's own path, `/`) or a `path` under it (`project/:id`), and `load`, which imports its page: `load: () => import("./components/overview")`, the page the module's default export (`IRouteModule`). |
| `NotFound` | The editor's page for a path nothing answers, for an area that finds nothing at a path it does answer (`/project/<unknown id>`); while modules are still loading, the skeleton, as the module that answers may yet arrive. |

## How it works

- **`start` hands `@common/module-loader`'s `ModuleLoader` the workbench and every area's bootstrapper**:
  `WorkbenchModule` is in the main bundle, and each area's chunk downloads at once with the others'. The loader runs
  shrub's hooks progressively, the main bundle's modules first and then each area's as its chunk lands, keeps each
  module apart, so an area that fails takes only the modules that need it down with it, and records each module's
  status for the devtools' status bar (its `CLAUDE.md`). **The shell draws before any area arrives**, as the main
  bundle waits for no chunk; `start` resolves once every module has loaded or failed.
- **`WorkbenchModule.configure`** registers its areas' and its theme's events with the devtools
  (`IDevtoolsConfiguration.registerEvent`, their `CLAUDE.md`, *Events*: `areas-changed`, the areas' names, and
  `theme-changed`), then its **one route**, `workbench`: the shell at every path (`/*`), loaded lazily. It builds the
  router straight away, before any area registers, since the areas' routes are drawn inside the shell rather than
  added to the router, and doesn't wait for `next()`. It renders `StrictMode > ServicesContext.Provider >
  RouterProvider`, so a route's components can `useService`; `ReactModule` draws it once the main bundle's modules
  have configured.
- **The shell follows the areas** (`IAreaService.onChanged`), reading them again once it listens. An area's menu is
  its section of the explorer: the `title` is the section's heading and the `items` its links (`href`, `title`), so
  one area can list many (the workspace lists every project). An area can change its links as it goes
  (`setMenuItems`, the workspace's manifest as each project registers); its route stays the same object, so its page
  stays loaded and mounted. Sections sit in menu `order`.
- **`AreaRoutes` draws the areas' routes in the editor**, with react-router's `useRoutes`, as descendant routes of the
  shell's: each area's route, and `NotFound` (`*`) for a path none answers. They are worked out at each draw, so an
  area registered late is routed from then on, where a data router takes every route as it is made (and
  `router.patchRoutes`, which could add one, is react-router's private API).
- **`AreaLoader` loads an area's page** the first time its route is drawn: `useRoutes` ignores a route's `lazy`, which
  only a data router resolves, so it makes a `React.lazy` of the route's `load`, once per route (`useMemo`), so a
  redraw when another area registers keeps the page mounted. Its `Suspense` shows the skeleton while the page loads.
  Moving to another page, react-router's transition keeps the old one on show until the new one has loaded.
- **The skeleton stands in for what is still loading**, on `useModulesLoading`, which follows `IModuleStatusService`
  for any module still `loading`. `NotFound` draws `Skeleton` in place of itself while modules load, as the module
  that answers its path may yet arrive, so a deep link (`/project/atom-forms`) shows the skeleton, not not-found,
  until its area and its project are in; and the explorer draws `ExplorerSkeleton` until the first area registers.
  `Skeleton` is a tab strip with one tab, then a headline and three paragraphs; `ExplorerSkeleton` is two sections, a
  heading over one link and a heading over three. Both are bars in the `skeleton` colour that pulse, unless the
  visitor asks for less motion (`@common/ui`'s `_skeleton.scss`). Screen readers hear `Loading` (`aria-busy`), and
  none of the bars.

## Dock

- **The shell's last row, `workbench-dock` (`workbench__dock`), holds `@app/devtools`' `Dock`**: its panel over its
  status bar. The row sticks to the bottom of the window, so an open panel stays in view as the page scrolls.
  Everything in it is the devtools' (their `CLAUDE.md`): the workbench only places it.
- **`DevtoolsModule` is one of `WorkbenchModule`'s dependencies**, so it loads first and its services are there
  before the workbench's `configure` runs.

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
- No navigation service: an area's route is part of the area, drawn by the shell. `INavigationService` (`navigateTo`)
  comes back when an area needs it.

## Element ids

`<area>-<element>__<part>`, as in atom.workbench: `workbench`, `workbench-sky`, `workbench-header`,
`workbench-header__brand`, `workbench-header__github`, `workbench-header__theme`, `workbench-explorer`,
`workbench-explorer__<area name>` (an area's section), `workbench-explorer__skeleton`, `workbench-editor`,
`workbench-dock` (the row the devtools' dock sits in; theirs are `devtools-…`), `workbench-not-found`,
`workbench-not-found__home`, `workbench-skeleton`. They are for tests;
styling is by the BEM classes `@common/ui` defines (`workbench__header`, `workbench__explorer-title`,
`theme-toggle__option--on`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the devtools' and the shared packages' source through
the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile. `area-service.test.ts` covers
ordering, `onChanged` raised with every area as each registers, duplicate names, a route with neither an index nor a
path, an area's links replaced, keeping its place and its route, every area raised, and links refused for an area not
registered; `workbench.test.ts` draws the shell at every path (`/*`) in a memory router, as the module routes it, over
the devtools' real services and a loader's status service with the modules given still loading, and checks the
explorer's sections and their links, each area's page drawn in the editor at its route (`/` and `project/:id`),
not-found, the skeleton in the editor and the explorer while a module is loading and no area answers, then not-found
once none is, the explorer's skeleton gone once an area registers, the skeleton while an area's page loads, an area
registered after the shell was drawn listed and routed from then on, one registered after its first draw but before
it listened, the devtools'
dock in its row after the editor (their panel, hidden, over their status bar), and the header's link to GitHub,
opening in a new tab;
`storage-service.test.ts` covers the JSON round trip, local and session kept apart, removing, values that fail their
schema or aren't JSON, and storage switched off; `theme-service.test.ts` covers the starting theme (stored, a stored
value that isn't a theme, else the system's), drawing, storing and `onChanged`, each test over one real storage
service; `theme-toggle.test.ts` clicks the switch, and shows a theme switched after its first draw but before it
listened; `sky-service.test.ts` checks the canvas is sized to its box at the pixel ratio, and left clear in light;
`sky.test.ts` draws the sky over a real sky service whose `draw` is watched: drawn once mounted, again on a theme
change and on a resize, and not after it is gone. jsdom has no canvas, so the sky's drawing itself is checked in a
browser. The storage, theme and sky tests clear the storage they use (and `data-theme`) after each test.
`change-first.ts` is the tests' helper, not a test: `ChangeFirst`, drawn just before the component under test, makes
a change as its effect runs, after that component's first draw and before it listens; the theme toggle and workbench
tests draw it to check each reads its value again once it listens. The devtools' tests keep a copy of it.
