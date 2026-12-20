# `@app/workbench`

The shell every area of the site plugs into, modelled on atom.workbench's: `WorkbenchModule` owns the routes and
renders the app, and each area is a shrub module that registers itself through `IWorkbenchConfiguration`. The shell
is a header (with the light/dark toggle), an explorer listing every area, and an editor the current route draws in.

Module dependencies: `ReactModule`, `ReactRouterModule`. Package dependencies: `@common/event-emitter`,
`@common/react`, `@common/react-router`, `@shrub/core`, `react-router`. Its styles are `@common/ui`'s, not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench and every area whose bootstrapper answers an import. The web app's `main.tsx` calls it. |
| `IModuleBootstrapper` / `ModuleImportFunction` | What every area exports: `() => () => import("./module").then(module => module.XModule)`, or `undefined` from the outer call to leave the area out. |
| `WorkbenchModule` | `name: "workbench"`. Registers the services below and the routes, then renders the app. |
| `IWorkbenchConfiguration` | What an area's `configure` resolves: `registerArea`, `registerChildRoute`, `registerRoute`. |
| `IAreaService` / `AreaService` | Holds the areas; `getAreas()` answers them in menu order, unordered ones last. |
| `INavigationRegistrationService` / `NavigationService` | Checks a route has an index or a path, and hands it to `IReactRouterService`. |
| `IThemeService` / `ThemeService` / `Theme` | Holds the theme (`"dark" \| "light"`): `theme`, `setTheme`, `toggleTheme`, and `onChanged` raised with each new one. |
| `IWorkbenchArea`, `IWorkbenchMenu`, `IWorkbenchRoute` | The shapes an area registers. |

## How it works

- **The bootstrapper puts every area's import in the `dependencies` of one host module**, beside `WorkbenchModule`,
  because shrub types a lazy import only as a dependency. The host is `workbench-host`: shrub tracks modules by name
  and rejects one that depends on a module sharing its name. At load, shrub tries `new` on each function first and calls
  the ones that can't be constructed, so **an area's import must stay an arrow function**: a `function () {}` would
  be constructed instead of called. Each area's code downloads when the loader reaches it.
- **`WorkbenchModule.configure`** registers the `workbench` route (`/`, the shell) and a `*` child of it (not found),
  then `await next()`, where every area registers. Only after that does it build the router, since react-router needs
  every route at creation. It renders `StrictMode > ServicesContext.Provider > RouterProvider`, so a route's
  components can `useService`.
- `registerArea` adds the area's route as a child of `workbench`, so the area draws inside the shell. An area's
  explorer entry links to its `href`, else its route's `path`, else `/` for an index route.
- Every route is lazy: `lazy: () => import("./components").then(module => ({ Component: module.default }))`.

## Theme

- **`ThemeService` starts in the theme the visitor last chose** (`localStorage` key `theme`), else the system's
  (`prefers-color-scheme`), and draws the page in it by setting `data-theme` on `<html>`, which `@common/ui`'s
  `_theme.scss` reads. It does that as it is constructed, so **`WorkbenchModule.configure` resolves it first**,
  before anything renders. Storage that is switched off is tolerated: the choice then lasts until the page closes.
- `setTheme` draws, stores and raises `onChanged`; setting the theme already on does nothing.
- `ThemeToggle` (the header's switch) keeps the theme in state, follows `onChanged` in an effect, and shows both
  options with the one on filled. Its `aria-label` names the theme a click switches to.

## Differences from atom.workbench

- No session, login, API clients, gateways, forms, modals, toasts or cache: the site needs none of them.
- Not found draws inside the shell, not as a bare page.
- No module settings: nothing reads any yet.
- `AreaService` answers `getAreas()` in menu order in place of `getMenus`/`getArea`; names are not kebab-cased (no
  lodash), and a menu has no `icon` or `subtitle`.
- `NavigationService` only registers routes; `INavigationService` (`navigateTo`) comes back when an area needs it.

## Element ids

`<area>-<element>__<part>`, as in atom.workbench: `workbench`, `workbench-header`, `workbench-header__brand`,
`workbench-header__theme`, `workbench-explorer`, `workbench-explorer__<area name>`, `workbench-editor`,
`workbench-not-found`, `workbench-not-found__home`. They are for tests; styling is by the BEM classes `@common/ui`
defines (`workbench__header`, `theme-toggle__option--on`, `not-found__title`, ...).

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the shared packages' source through the vitest
aliases; `oxc.decorator.legacy` lets the services' decorators compile. `area-service.test.ts` covers ordering, route
registration and duplicate names over a `fake` navigation service; `navigation-service.test.ts` registers routes on a
real router service; `workbench.test.ts` draws the shell in a memory router and checks the explorer's links and
not-found; `theme-service.test.ts` covers the starting theme (stored, else the system's), drawing, storing and
`onChanged`; `theme-toggle.test.ts` clicks the switch. The theme tests clear `localStorage` and `data-theme` after
each test.
