# `@shrub-app/workbench`

The shell of the shrub site, the showcase of modules for @shrub/core: a header, the half kept for the drawing beside
the half the pages draw in, both empty until there are modules, and a footer. `WorkbenchModule` owns the router and
renders the app, and draws before any module has arrived.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), as the footer
says; the header links to it.

Module dependencies: `ReactModule`, `ReactRouterModule`. Package dependencies: `@common/module-loader` (which loads the
site), `@common/react`, `@common/react-router`, `@shrub/core`, `react-router`. Its styles are `@shrub-app/ui`'s, not its
own. It shares nothing with `@app/workbench`, vainavicz.dev's shell, but the `@common` packages under both.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench, which draws the site at once, then every module whose bootstrapper it is given (`@common/module-loader`'s `IModuleBootstrapper`) as its chunk lands. The web app's `main.tsx` calls it. |
| `IWorkbenchBootstrapperOptions` | What `start` is given: the `bootstrappers`. |
| `WorkbenchModule` | `name: "workbench"`. Registers its one route, the shell at every path (`/*`), then renders the app. |

## Element ids

`workbench`, `workbench-header`, `workbench-header__brand`, `workbench-header__github`, `workbench-drawing`,
`workbench-main`, `workbench-footer`. They are for tests; styling is by the BEM classes `@shrub-app/ui` defines.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias.

- `workbench-bootstrapper.test.ts` starts the site as `main.tsx` does, with a module that never arrives, and finds the
  shell drawn.
