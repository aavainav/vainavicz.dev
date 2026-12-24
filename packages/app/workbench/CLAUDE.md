# `@app/workbench`

The shell every area of the site plugs into, modelled on atom.workbench's: `WorkbenchModule` owns the routes and
renders the app, and each area is a shrub module that registers itself through `IWorkbenchConfiguration`. The shell
is a header (with a link to Adam's GitHub and the light/dark toggle), an explorer with a section for every area, an
editor the current route draws in, and a row along the bottom, over dark's sky, holding the devtools' dock
(`@app/devtools`: a panel, closed until opened, over the status bar).

Module dependencies: `DevtoolsModule`, `ReactModule`, `ReactRouterModule`. Package dependencies: `@app/devtools`,
`@common/event-emitter`, `@common/react`, `@common/react-router`, `@shrub/core`, `react-router`, `zod`. Its styles are
`@common/ui`'s, not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench and every area whose bootstrapper it is given, in one load. The web app's `main.tsx` calls it. |
| `IModuleBootstrapper` | What every area exports: the lazy import of its module, `() => import("./module").then(module => module.XModule)`. |
| `WorkbenchModule` | `name: "workbench"`. Registers the services below and the routes, then renders the app. |
| `IWorkbenchConfiguration` | What an area's `configure` resolves: `registerArea`, `registerChildRoute`, `registerRoute`. An area registers its events with the devtools' `IDevtoolsConfiguration` instead. |
| `IAreaService` / `AreaService` | Holds the areas; `getAreas()` answers them in menu order, unordered ones last. |
| `INavigationRegistrationService` / `NavigationService` | Checks a route has an index or a path, and hands it to `IReactRouterService`. |
| `ISkyService` / `SkyService` | Draws deep space's sky on a canvas: `draw(canvas)`. |
| `IStorageService` / `StorageService` / `StorageLocation` | Keeps values in local or session storage, as JSON: `get(location, key, schema)`, `remove(location, key)`, `set(location, key, value)`. |
| `IThemeService` / `ThemeService` / `Theme` | Holds the theme (`"dark" \| "light"`): `theme`, `setTheme`, `toggleTheme`, and `onChanged` raised with each new one. |
| `IWorkbenchArea`, `IWorkbenchMenu`, `IWorkbenchMenuItem`, `IWorkbenchRoute` | The shapes an area registers. |
| `NotFound` | The editor's page for a path nothing answers, for an area that finds nothing at a path it does answer (`/project/<unknown id>`). |

## How it works

- **`start` puts every area's import in the `dependencies` of one host module**, beside `WorkbenchModule`,
  because shrub types a lazy import only as a dependency. The host is `workbench-host`: shrub tracks modules by name
  and rejects one that depends on a module sharing its name. At load, shrub tries `new` on each function first and calls
  the ones that can't be constructed, so **an area's import must stay an arrow function**: a `function () {}` would
  be constructed instead of called. Each area's code downloads when the loader reaches it.
- **`WorkbenchModule.configure`** registers its theme's event with the devtools (`IDevtoolsConfiguration.registerEvent`,
  their `CLAUDE.md`, *Events*), the `workbench` route (`/`, the shell) and a `*` child of it (not found), then
  `await next()`, where every area registers. Only after that does it build the router, since react-router needs
  every route at creation. It renders
  `StrictMode > ServicesContext.Provider > RouterProvider`, so a route's components can `useService`.
- `registerArea` adds the area's route as a child of `workbench`, so the area draws inside the shell. An area's menu
  is its section of the explorer: the `title` is the section's heading and the `items` its links (`href`, `title`),
  so one area can list many (the workspace lists every project). Sections sit in menu `order`.
- Every route is lazy: `lazy: () => import("./components").then(module => ({ Component: module.default }))`.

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
- `NavigationService` only registers routes; `INavigationService` (`navigateTo`) comes back when an area needs it.

## Element ids

`<area>-<element>__<part>`, as in atom.workbench: `workbench`, `workbench-sky`, `workbench-header`,
`workbench-header__brand`, `workbench-header__github`, `workbench-header__theme`, `workbench-explorer`,
`workbench-explorer__<area name>` (an area's section), `workbench-editor`, `workbench-dock` (the row the devtools'
dock sits in; theirs are `devtools-…`), `workbench-not-found`, `workbench-not-found__home`. They are for tests;
styling is by the BEM classes `@common/ui` defines (`workbench__header`, `workbench__explorer-title`,
`theme-toggle__option--on`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the devtools' and the shared packages' source through
the vitest aliases; `oxc.decorator.legacy` lets the services' decorators compile. `area-service.test.ts` covers
ordering, route registration and duplicate names over a `fake` navigation service; `navigation-service.test.ts`
registers routes on a real router service; `workbench.test.ts` draws the shell in a memory router, over the devtools'
real services, and checks the explorer's sections and their links, not-found, the devtools' dock in its row after the
editor (their panel, hidden, over their status bar), and the header's link to GitHub, opening in a new tab;
`storage-service.test.ts` covers the JSON round trip, local and session kept apart, removing, values that fail their
schema or aren't JSON, and storage switched off; `theme-service.test.ts` covers the starting theme (stored, a stored
value that isn't a theme, else the system's), drawing, storing and `onChanged`, each test over one real storage
service; `theme-toggle.test.ts` clicks the switch, and shows a theme switched after its first draw but before it
listened; `sky-service.test.ts` checks the canvas is sized to its box at the pixel ratio, and left clear in light;
`sky.test.ts` draws the sky over a real sky service whose `draw` is watched: drawn once mounted, again on a theme
change and on a resize, and not after it is gone. jsdom has no canvas, so the sky's drawing itself is checked in a
browser. The storage, theme and sky tests clear the storage they use (and `data-theme`) after each test.
`change-first.ts` is the tests' helper, not a test: `ChangeFirst`, drawn just before the component under test, makes
a change as its effect runs, after that component's first draw and before it listens; the theme toggle test draws it
to check the toggle reads the theme again once it listens. The devtools' tests keep a copy of it.
