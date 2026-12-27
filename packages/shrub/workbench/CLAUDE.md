# `@shrub-app/workbench`

The shell of the shrub site, the showcase of modules for @shrub/core: a header, the half kept for the drawing, still
empty, beside the front page's list of modules, and a footer that counts them as they load. `WorkbenchModule` owns the
router and renders the app, and draws before any module has arrived.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), as the footer
says; the header links to it.

Module dependencies: `ReactModule`, `ReactRouterModule`. Package dependencies: `@common/event-emitter`,
`@common/module-loader` (which loads the site), `@common/react`, `@common/react-router`, `@shrub/core`,
`react-router`. Its styles are `@shrub-app/ui`'s, not its own. It shares nothing with `@app/workbench`, vainavicz.dev's
shell, but the `@common` packages under both.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench, which draws the site at once, then every module whose bootstrapper it is given (`@common/module-loader`'s `IModuleBootstrapper`) as its chunk lands. The web app's `main.tsx` calls it. |
| `IWorkbenchBootstrapperOptions` | What `start` is given: the `bootstrappers`. |
| `WorkbenchModule` | `name: "workbench"`. Registers `IModuleService` and its one route, the shell at every path (`/*`), then renders the app. |
| `IModuleService` / `ModuleService` | Holds the site's modules: `getModules()` answers every one `main.tsx` lists, in its order, and `onChanged` is raised with all of them each time one arrives, loads or fails. |
| `ISiteModule` | A module on the site: its `name`, and its `status` (`"failed" \| "loaded" \| "loading"`). |

## How it works

**Every module is listed from the first draw.** The loader records each one `main.tsx` lists before the workbench runs
(`IModuleStatusService`, `isListed`), and `ModuleService` reads the list, and where each module is, from there. The
front page says it in words for each, `Loading`, `Loaded` or `Didn't load`, beside a ring that draws itself while the
module loads (`ModuleMark`), and the footer counts them.

## Element ids

`workbench`, `workbench-header`, `workbench-header__brand`, `workbench-header__github`, `workbench-drawing`,
`workbench-main`, `workbench-home`, `workbench-home__<module>`, `workbench-footer`, `workbench-footer__count`. They are
for tests; styling is by the BEM classes `@shrub-app/ui` defines.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias.

- `workbench-bootstrapper.test.ts` starts the site as `main.tsx` does, each module arriving when the test says: every
  one listed as loading before any has; each said to be loaded as it lands, one listed later before a slow one listed
  first; and one that fails said so, while the rest load.
- `module-service.test.ts`: the modules `main.tsx` lists, in order, with none of the shell's own; and all of them raised
  as one loads.
- `use-modules.test.ts`: a module that loads between the first draw and listening caught up with.
