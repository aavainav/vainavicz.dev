# `@app/workbench`

The shell of the site, which its modules load into: a header, with a link to Adam's GitHub, the main area, with the
list of apps and the headline, and a footer. `WorkbenchModule` owns the router and renders the app, and draws before any
module has arrived.

Module dependencies: `ReactModule`, `ReactRouterModule`. Package dependencies: `@common/event-emitter`,
`@common/module-loader` (which loads the site), `@common/react`, `@common/react-router`, `@shrub/core`, `react-router`.
Its styles are `@common/ui`'s, not its own.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench, which draws the site at once, then every module whose bootstrapper it is given (`@common/module-loader`'s `IModuleBootstrapper`) as its chunk lands. The web app's `main.tsx` calls it. |
| `IWorkbenchBootstrapperOptions` | What `start` is given: the `bootstrappers`. |
| `WorkbenchModule` | `name: "workbench"`. Registers `IAppService`, adds the site's one route, then renders the app. |
| `IWorkbenchConfiguration` | How a module plugs in: `registerApp(app)`, called in its `configure`, adds an app to the site. |
| `IApp` | An app on the site: its `id`, the name of its module, and its `title`, as the site shows it. |
| `IAppService` / `AppService` | Holds the site's apps: `apps`, an `IObservableValue`, is every one registered so far, in the order they registered, and changes as one is added. |

## How it works

- **The shell is in the main bundle and waits for no module**, so it draws as soon as the main bundle has configured;
  `start` resolves once every module has loaded or failed.
- **One route, `workbench`, answers every address** (`/*`) with the shell, the list of apps and the headline. The site
  has no other page yet, nor a not-found page.
- **An app is a module that registers itself.** It depends on `WorkbenchModule` and calls `registerApp` in its
  `configure`, so the site has an app once its module has loaded, and none whose module failed. `AppList` shows their
  names, following `IAppService` through `useObservableValue`; they aren't links, as an app has no page yet.
- It renders `StrictMode > ServicesContext.Provider > RouterProvider`, so a route's components can `useService`.

## Element ids

`workbench`, `workbench-header`, `workbench-header__brand`, `workbench-header__github`, `workbench-main`,
`workbench-apps`, `workbench-apps__<app>`, `workbench-headline`, `workbench-footer`. They are for tests; styling is by
the BEM classes `@common/ui` defines.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias.
`workbench-bootstrapper.test.ts` starts the site as `main.tsx` does: the shell's parts, in order; the headline; the shell
at any address; and the shell drawn before a listed module has arrived, which is then configured once it lands.
`workbench-module.test.ts`: an app registered through the workbench's configuration. `app-service.test.ts`: the apps
held in order, and all of them raised as one registers. `app-list.test.ts`: the names of the apps, in order, and one
added as it registers.
