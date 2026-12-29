# `@shrub-app/workbench`

The shell of the shrub site, the showcase of modules for @shrub/core: a header, the shrub, which grows as the modules
load, over the details of the one pointed at, beside the page the address opens, the list of them or one's own, and a
footer that counts them.
`WorkbenchModule` owns the router and renders the app, and draws before any module has arrived.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), as the footer
says; the header links to it.

Module dependencies: `ReactModule`, `ReactRouterModule`. Package dependencies: `@common/devtools`,
`@common/event-emitter`, `@common/module-loader` (which loads the site), `@common/react`, `@common/react-router`,
`@shrub/core`, `react-router`. Its styles are `@shrub-app/ui`'s, not its own. It shares nothing with `@app/workbench`,
vainavicz.dev's shell, but the `@common` packages under both.

## Exports

| Export | What it is |
| --- | --- |
| `WorkbenchBootstrapper.start({ bootstrappers })` | Loads the workbench, which draws the site at once, then every module whose bootstrapper it is given as its chunk lands. The web app's `main.tsx` calls it. |
| `ISiteModuleBootstrapper` | What `main.tsx` lists for a module: `@common/module-loader`'s `IModuleBootstrapper`, `{ name, load }`, with its `category`. |
| `IWorkbenchBootstrapperOptions` | What `start` is given: the `bootstrappers`. |
| `WorkbenchModule` | `name: "workbench"`. Registers `IModuleService`, `INavigationService`, `IShrubService` and the site's routes, then renders the app. |
| `IWorkbenchConfiguration` | How a module plugs in: `registerPage(name, page)`, called in its `configure`, gives its page what it shows. |
| `IModulePage` | What a module gives its page: its `description`, and, if it has them, a `sample` of the code an app uses it with and a `demo`, a component. |
| `IModuleService` / `ModuleService` | Holds the site's modules: `modules`, an `IObservableValue`, is every one `main.tsx` lists, in its order, and changes each time one arrives, loads or fails, or registers its page. |
| `Category` / `ICategory` / `categories` | What kind of module one is (`"interface"`, `"routing"`, `"startup"`, `"events"`, `"dev-tools"`); and every category, with its name and description, in the order the front page lists them. |
| `ISiteModule` | A module on the site: its `name`, its `category`, its `status` (`"failed" \| "loaded" \| "loading"`), and its `page`, once it has registered it. |

## How it works

**Every module is listed from the first draw.** The loader records each one `main.tsx` lists before the workbench runs
(`IModuleStatusService`, `isListed`), and `ModuleService` reads the list, and where each module is, from there. The
front page says it in words for each, `Loading`, `Loaded` or `Didn't load`, beside a ring that draws itself while the
module loads (`ModuleMark`), and the footer counts them.

**The shell draws every address** (`module.ts`): the front page at `/` (`Home`), a module's page at `/module/<name>`
(`ModulePage`), and `NotFound` at any other, or for a module `main.tsx` doesn't list. A module adds no route of its
own: one route serves them all, so a page opens at once, before its module has arrived. `toModulePath` makes the
address. `NavigationService` follows where the visitor is, from the router, so nothing has to tell it: the address,
the module the page is about, and whether a link opened it, with `onNavigated` raised as each page opens; and it loads
the site again (`reload`). What another service needs to know of the address goes there. A page opened by a link takes
the focus to its title, as the link followed is gone with its page.

**The devtools are at `/devtools`**, in place of the shell. `WorkbenchBootstrapper` lists `DevtoolsModule` before
`WorkbenchModule`, as a route added after the router is created is ignored.

**What a module's page shows comes with the module.** It depends on `WorkbenchModule` and registers its page in its
`configure`, so main.tsx, and the main bundle, hold nothing but its name and category:

```ts
config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration)
    .registerPage(this.name, { demo: Demo, description: "…", sample });
```

Until it has loaded, the page shows its name, its category and where it is, over a skeleton with the shape of the rest
(`ModuleSkeleton`), so nothing moves as the words come in. Then `ModuleContent` draws them: the description, the
sample under *Use it*, as written, and the demo. The demo is a component, not an import of one, as it came in the
module's own chunk; it is drawn inside the site's services, so it can use them, and starts afresh on each module's
page. One that throws as it draws is replaced, in its frame alone, by words that say so (`ErrorBoundary`); without
that React Router would put its own error screen in place of the whole site. An error thrown in a demo's event
handler, or in a promise, stops nothing being drawn, so it only reaches the console.

**A module that didn't load has a page that says so**, with a *Try again* button (`ModuleFailure`), and the rest of the
site carries on. The button loads the whole site again at the same address (`INavigationService.reload`), rather than
the module alone. A browser can remember that a chunk failed: Chromium does when the server answers with an error, and
its next `import()` fails without asking again. A new release can also have replaced the chunk with one of another
name, which only a new `index.html` knows.

**The front page lists the modules by category**, in `categories`' order, leaving out a category with none. A module's
category is on its bootstrapper, not in the module, as the page shows it before the module has arrived; the loader keeps
it with the module's status. A new category needs its entry in `categories`, its icon in `category-icon.tsx`, and its
colours in `@shrub-app/ui` (`_theme.scss`, and its name in `_variables.scss`).

**The shrub has a branch for each module**, by category from left to right. `ShrubService` grows it: it draws each frame
on the canvas `Shrub` gives it, and tells the drawing as each module loads. An import says nothing of how far it has
got, so a branch creeps on while its module loads, most of the way within a few seconds, and stops short of the tip:
the line says loading, and the star at its tip says done. As the module loads, or fails, its name shows over the tip, a
link to its page, with the word in the list, and the line sweeps the rest of the way in (`sweepTime`, 0.15 s at the
most), where the star appears.

- `src/shrub/` is the drawing itself, and knows nothing of modules, services or the page: `layout.ts` (where the
  branches run, the same for the same number of modules), `route.ts` (one branch's line), `growth.ts` (how a branch
  moves on with time), `random.ts` and `drawing.ts` (`ShrubDrawing`, which puts them on a canvas). It is the
  TypeScript conversion of a loader made for this site, `shrub-links.js`, keeping its `branching` design alone; the
  numbers in it are the design, so changing one changes the shrub's shape. How a branch ends is the site's own: the
  loader's grew on to its tip after the module had finished, by up to a second.
- The names are real links laid over the canvas, so they work with a keyboard and a screen reader. The service places
  each at its tip; a canvas can't read custom properties, so it takes its colours from the elements: the ink from the
  canvas's own, and each branch's from its link's.
- With reduced motion the branches still grow, as that says how far the site has got, but nothing twinkles, flashes or
  swells.

**The panel under the shrub tells of the module pointed at** (`Details`): where it is, and its category; and of the
site as a whole while none is. A module is pointed at by its star, with the pointer or the keyboard, or by its row in
the list; either way `IShrubService.pointAt` lights its branch and dims the rest. While a module's page is open its
branch stays lit (`ShrubService` follows `INavigationService`), but while another is pointed at.
`IShrubService.branches`, an `IObservableValue`, has the one lit marked `isLit`.

## Element ids

`workbench`, `workbench-header`, `workbench-header__brand`, `workbench-header__github`, `workbench-drawing`,
`workbench-shrub`, `workbench-shrub__<module>`, `workbench-details`, `workbench-details__name`,
`workbench-details__status`, `workbench-details__category`, `workbench-main`, `workbench-home`,
`workbench-home__<module>`, `workbench-category__<category>`, `workbench-module`, `workbench-module__back`,
`workbench-module__name`, `workbench-module__status`, `workbench-module__description`, `workbench-module__sample`,
`workbench-module__demo`, `workbench-module__failure`, `workbench-module__retry`, `workbench-not-found`,
`workbench-not-found__home`, `workbench-footer`, `workbench-footer__count`. They are for tests; styling is by the BEM
classes `@shrub-app/ui` defines.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias.

- `workbench-bootstrapper.test.ts` starts the site as `main.tsx` does, each module arriving when the test says: every
  one listed as loading before any has; the modules listed by category; each said to be loaded as it lands, one listed
  later before a slow one listed first; the details of the one whose row is pointed at; and one that fails said so,
  while the rest load.
- `module-service.test.ts`: the modules `main.tsx` lists, in order, each with its category, with none of the shell's
  own; all of them raised as one loads; and the page one registers.
- `module-page.test.ts`: a module's page opened from its row, its star or its address, before the module has arrived,
  and closed; its skeleton, then its description; a demo started afresh on each page; its branch lit and its star
  marked while it is open; the focus; one that didn't load tried again; and an address with nothing at it.
- `module-content.test.ts`: a module's description, its code as written and its demo; a demo that throws, said so in
  its place alone; and no part for what the module lacks.
- `navigation-service.test.ts`: where the site starts; each address raised as its page opens; the module on a module's
  page alone; and a page a link opened told from one gone back to.
- `shrub-service.test.ts`: a branch's name shown as its module loads, or fails, and no other; what is raised;
  the elements laid over the tips, and the branches drawn in their colours; and no frame once stopped.
- `shrub.test.ts`: each name shown as its module loads, one that didn't load said so, and the links.
- `details.test.ts`: the panel telling of the site, then of the module pointed at, one that hasn't loaded too.
- `devtools.test.ts`: the devtools open at their own address, in place of the shell, counting the modules as they load;
  and they aren't listed among the site's own.
- `layout.test.ts` and `growth.test.ts`: the shrub's shape, for one module to twelve, and how a branch grows.
- `start-site.ts` starts the site for a test as `main.tsx` does, each module arriving when the test says.
- `create-router.ts` is a real router with the site's addresses, for a test of a service alone.
- `fake-canvas.ts` is the canvas they draw on, as jsdom has none: its frames run when a test says.
