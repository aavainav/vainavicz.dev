# `@app/devtools`

The site's devtools, which show a visitor how the site is put together from `@shrub/core` modules: its modules as a map
and a list, and a page for each. **It is being built**; each part is described here as it is added.

It is a shrub module, `DevtoolsModule`, its one export. It shows the loader's (`@common/module-loader`) record of the
site's modules.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency
this package is built on.

Module dependencies: `ReactRouterModule`. Package dependencies: `@common/event-emitter`, `@common/module-loader`,
`@common/react`, `@common/react-router`, `@shrub/core`, `react-router`.

## The page

`DevtoolsModule` (`src/module.ts`), named `devtools`, registers `IModuleService` and adds one route,
`devtools/:name?`, to the shell's, `workbench`, so the page is in the shell's main area. **The workbench lists it after
itself** in the loader's `modules`, and waits for it (`next`) between adding the shell's route and creating the router:
the shell's route has to be there first, and one added after the router is created is ignored. It can't depend on
`WorkbenchModule`, as `@app/workbench` depends on this package.

The page (`src/components/devtools.tsx`) is a chunk of its own, so `index.ts` doesn't export it. It draws the map and
the page's pane, and says so when no module has the name in the address. Its links keep the window where it is scrolled
(`preventScrollReset`), as on a narrow screen the shell would otherwise go back to the map, above the page just opened.
If that leaves the top of the page above the window, the window goes to it, but not on the way back, when the shell
returns to where it was.

At `/devtools` the pane holds the main page, `ModuleList` (`src/components/module-list.tsx`): the shell's name, how many
modules have loaded, and when the last of those arrived. Under them is every module but the shell, each row a link to
its page with when it arrived, grouped by what they plug into (`host`), with the roots last. A row lights its module on
the map, and is marked while its module is pointed at there. `Devtools` forgets the module pointed at when the address
changes, as a row goes with its page.

Between the summary and the list is an `ErrorPanel` (`src/components/error-panel.tsx`) for each module that failed of
itself: the step, the message, the stack, the module's `LoadSteps`, and the modules that failed because they need it,
which have no panel of their own. Pointing at one lights its module on the map.

At a module's address the pane holds `ModulePage` (`src/components/module-page.tsx`): the module's status, its name, and
when it loaded or what became of it, with the way back. A loaded module with no time came with the page, or in the chunk
of one that needs it; the loader doesn't say which. A failed one has its `ErrorPanel`, with no link or load steps
(`isOpen`), as the page has the steps itself. Under those are links to the modules it needs and those that need it, only
the ones that list one another. Pointing at a link lights its module on the map.

Last on that page is `LoadSteps` (`src/components/load-steps.tsx`): a box for the import and for each of shrub's
lifecycle methods, saying whether it ran, failed, wasn't reached, or isn't used, as the module doesn't define it. The
loader records no step as it runs, so of one still loading it says only that its import ran, once it has arrived. A
module that fails because one it needs did fails at the step it had come to, whether or not it defines that one.

The pane is a new one for each address (its `key`), so its own scroll starts at the top.

## The modules

`IModuleService` (`src/services/module.ts`) holds the site's modules as the devtools show them: `modules`, an
`IObservableValue` of `IAppModule` (`src/models/module.ts`), worked out from the loader's `IModuleStatusService` and
again each time its `entries` change. The loader keeps every entry, so the service can be made at any time. Components
follow `modules`, and none reads the loader's entries itself.

- `host` and `isRoot` come from `createTree`, called once per change; the shell has no `host`.
- `dependents` are the modules that need one themselves, not through another.
- `tone` is the module's place among those that are neither the shell nor a root, `0` to `9` and round again; or
  `"shell"` or `"root"`. It names a class of the theme's, `devtools--tone-<tone>`; `toToneClass` gives a module's
  classes, `devtools--failed` among them once it has failed.
- `statusWords` is what each status is called on the page, and `toSeconds` writes a time.
- `needsFailed` is whether a module needs one that failed, and so failed because of it.
- The shell is `workbench`, a constant.

## The map

`ModuleMap` (`src/components/module-map.tsx`) draws the map as SVG, filling its pane: the branches, then a star for each
module, a link to its page. A `ResizeObserver` gives it the pane's size, so it draws nothing until the first report, and
again at each change. A star is dashed, with no core, until its module loads, and takes the error's colour if it fails;
a branch that leads to nothing loaded is faint.

`ModuleName` (`src/components/module-name.tsx`) draws a module's name, over the stars, with its status under it unless
it has loaded. A name with no room isn't drawn until its module is pointed at or open. The names are `aria-hidden`: a
star's `aria-label` says its name and status, whether or not its name is drawn.

The way from the shell to one module is lit, and every other branch dimmed: the module pointed at, or else the open one.
The shell has no way to light. The star grows, and its name is drawn over the rest. `Devtools` holds the name of the
module pointed at, or with the focus, so that other parts of the page can light the map too.

`MapSky` (`src/components/map-sky.tsx`) draws the specks of light behind the map, for looks alone. They are the same for
every set of modules, and are scaled to fill the pane.

`src/map/` works out the map's shape from the modules' names and dependencies. It is pure functions, and knows
nothing of React, services, colours or a module's status.

- `layout.ts`: `createLayout(modules, shell, size)` gives the whole map but the names: its `stars`, `lines` and `dots`.
- `tree.ts`: `createTree(modules, shell)` finds what each module hangs from: of the modules it needs, the one furthest
  from the shell. What the shell needs, and what those need, are its roots (`isRoot`), and hang below it. A module
  whose dependencies aren't known yet hangs from the shell, so it can move once it arrives.
- `stars.ts`: `placeStars(modules, shell, size)` places a star for each module `createTree` placed, and the shell's: what
  plugs into the shell fans out above it, each module's fullest branch in the middle, and its roots below. A star keeps
  its `angle` and `distance` from the shell beside its `x` and `y`, for the branches to follow. Its numbers are the
  design.
- `branches.ts`: `growBranches` draws the way from the shell to each star as lines, bending at small dots. More than
  three from one star share stems, which fork. A line or a dot names the module whose colour it takes (`colorOf`) and
  the modules whose way it is on (`serves`), so one module's way can be lit. `isCrowded` says there are more than 16
  tips, whose branches are drawn finer.
- `label.ts`: `placeLabels(layout, size, noted)` puts each module's name above, below or beside its star, wherever it
  covers the least, and marks one with no room `isHidden`. `noted` names the modules with their status under their name,
  which takes a second line.
- `sky.ts`: `createSky()` scatters the specks behind the map, in four kinds from many faint ones to a few bright ones.
- `random.ts`: `toRandom(text)` gives a name the same number every time, so the map keeps its shape. Its constants are
  the design: changing one changes every map.

## The theme

`theme/` is the devtools' look, in SCSS, laid out as `@shrub-app/ui`'s is. The web app imports
`@app/devtools/theme/_main.scss` beside the site's stylesheet, and compiles it with `sass-embedded`.

- `_main.scss`: the entry, which `@use`s the theme, then each component's partial, alphabetically.
- `_theme.scss`: the colours, as `--devtools-<name>` on `.devtools`, the root element, never on `:root`. A module's
  colour is `--devtools-tone`, set by `devtools--tone-0` to `-9`, `--tone-root`, `--tone-shell` or `--failed`, which
  wins over the others.
- `_variables.scss`: the font stacks and `$line-width`.
- `components/_devtools.scss`: the frame: map pane and side pane, filling the shell's main area, or stacked in it
  under 1000px.
- `components/_error-panel.scss`: what went wrong with a module, edged in the error's colour. It sets `--devtools-fill`
  and `--devtools-line` anew for whatever is in it, to suit its own background.
- `components/_load-steps.scss`: the boxes of a module's load steps, two by two in a narrow pane and one by one on a
  phone.
- `components/_map-sky.scss`: the specks of light behind the map.
- `components/_module-list.scss`: the main page: its title and summary, and the groups and their rows, which fit
  themselves to the pane's width.
- `components/_module-map.scss`: the map's branches and stars, and the circle around a star with the focus.
- `components/_module-name.scss`: a module's name on the map, and the status under it.
- `components/_module-page.scss`: a module's page: the way back and its status, its star, name and summary, its
  links to other modules, and the room around its load steps.

**This departs from the standard that all styles live in `@common/ui`**: the devtools were made to be used by any app,
and still have a look of their own. So that they style nothing of the site's either, every selector starts with
`.devtools`.

The site loads the fonts: Instrument Serif for titles, Inter for whatever is read and JetBrains Mono for code. Each has
a fallback.

## Element ids

`devtools`, `devtools-map`, `devtools-map__<module>` (a module's star),
`devtools-side`, `devtools-list`, `devtools-list__summary`, `devtools-list__module-<module>` (a module's row),
`devtools-error__module-<module>` (a module's error panel), `devtools-module` (a module's page), `devtools-module__back`,
`devtools-module__needed-by`, `devtools-module__needs`, `devtools-module__status`, `devtools-module__steps`,
`devtools-module__summary`, `devtools-missing`, `devtools-missing__home`.
Every other id starts with `devtools-` too. They are for tests; styling is by the BEM classes.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias;
`oxc.decorator.legacy` lets `@Singleton` compile.

- `devtools.test.ts`: the main page at its own address alone; a name no module has, and the way back; a module's page,
  followed as it loads, and another opened from it at its top; a module's way lit by the pointer, by the focus, by its
  row in the list and by its page being open; the sky behind the map; and the window moved to the top of a page opened
  with it above the window, but not of one in sight, nor on the way back.
- `error-panel.test.ts`: the step, message and stack, however the browser writes one, or with none; which modules failed
  with it, those that need it through another included, and one that loaded all the same; and its load steps and
  the link to its page, or neither on that page.
- `label.test.ts`: every name shown on a wide map; one with no room hidden; none shown over another, a star or the map's
  edge; and the room for a status.
- `layout.test.ts`: the lines that serve each module of those apps lead from the shell to its star, at two sizes; the
  shared stems and their colour; the roots' dashed lines; the dots on their lines; and one still loading.
- `load-steps.test.ts`: what each box says of a module that failed at each of the four steps, one that loaded, one still
  to arrive, and one that arrived but is still loading.
- `module-list.test.ts`: the shell's name; the summary and a module's row with all loaded, one still loading and one
  failed, with and without a time; a panel for each failure's cause alone; the groups, the roots last; and the row of
  the module pointed at.
- `module-map.test.ts`: a star for each module, linked to its page and in its colour; its name, or none where there is
  no room; one that failed, and one still loading, each with its status; finer branches for many tips; room to press
  each star; the way lit to the module pointed at, or to the open one, and a hidden name shown; and the map drawn again
  as its pane changes size, or not at all in one with none.
- `module-page.test.ts`: the module's name, status and summary, and the way back; one loaded, still to arrive, arrived
  but still loading, and failed, with and without a time; two that failed together; the error panel; the links to
  what it needs and what needs it, or why there are none, each lighting its module; and its load steps.
- `module-service.test.ts`, against a real `ModuleStatusService`: every module it has recorded, though the service is
  made after they loaded; all of them raised at each change; one moving to its host as it arrives, with the same tone;
  the dependents; and the tones, in turn.
- `module.test.ts`, in a site that lists the devtools after its workbench: the page opened in the shell at its
  addresses, the browser's back button, every other address left to the workbench, and the devtools among the site's
  modules.
- `random.test.ts`: the number the design gives a name, and numbers spread from 0 to 1.
- `sky.test.ts`: how many specks there are of each kind, scattered over the whole sky, and the same every time.
- `stars.test.ts`: a star for each module of those apps, inside the map and clear of the others at three sizes; the
  roots below the shell; the fullest branch in the middle; and one still loading.
- `theme.test.ts`: the compiled theme has no selector or custom property that isn't the devtools' own; ten tones; and a
  failed module's colour wins over its tone.
- `tree.test.ts`: apps of 1, 5, 12 and 32 modules; a module that needs several; the roots; one whose dependencies
  aren't known, or aren't listed; and loops.
- `sample-modules.ts` holds the apps of 5, 12 and 32 modules the map's tests share, and `fake-resize-observer.ts` gives
  the map's pane a size, as jsdom lays nothing out.
