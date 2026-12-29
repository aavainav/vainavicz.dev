# `@common/devtools`

Devtools for an app built from `@shrub/core` modules: its modules as a map and a list, and a page for each. **It is
being built**, with nothing exported yet; each part is described here as it is added.

It is not a shrub module: it has no bootstrapper and registers no services. An app that uses it must load its modules
with `@common/module-loader`, whose record of them it shows.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency
this package is built on.

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@common/module-loader`, `@common/react`,
`@shrub/core`, `react-router`.

## The modules

`IModuleService` (`src/services/module.ts`) holds the app's modules as the devtools show them: `modules`, an
`IObservableValue` of `IAppModule` (`src/models/module.ts`), worked out from the loader's `IModuleStatusService` and
again each time its `entries` change. The loader keeps every entry, so the service can be made at any time. Components
follow `modules`, and none reads the loader's entries itself.

- `host` and `isRoot` come from `createTree`, called once per change; the shell has no `host`.
- `dependents` are the modules that need one themselves, not through another.
- `tone` is the module's place among those that are neither the shell nor a root, `0` to `9` and round again; or
  `"shell"` or `"root"`. It names a class of the theme's, `devtools--tone-<tone>`.
- The shell is `workbench`, a constant until an app needs another name.

## The map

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
  the modules whose way it is on (`serves`), so one module's way can be lit.
- `label.ts`: `placeLabels(layout, size, noted)` puts each module's name above, below or beside its star, wherever it
  covers the least, and marks one with no room `isHidden`. `noted` names the modules with their status under their name,
  which takes a second line.
- `random.ts`: `toRandom(text)` gives a name the same number every time, so the map keeps its shape. Its constants are
  the design: changing one changes every map.

## The theme

`theme/` is the devtools' look, in SCSS, laid out as `@shrub-app/ui`'s is. An app imports
`@common/devtools/theme/_main.scss` beside its own stylesheet, and needs `sass-embedded` to compile it.

- `_main.scss`: the entry, which `@use`s the theme, then each component's partial, alphabetically.
- `_theme.scss`: the colours, as `--devtools-<name>` on `.devtools`, the root element, never on `:root`. A module's
  colour is `--devtools-tone`, set by `devtools--tone-0` to `-9`, `--tone-root`, `--tone-shell` or `--failed`, which
  wins over the others.
- `_variables.scss`: the font stacks and `$line-width`.
- `components/_devtools.scss`: the frame: header, map pane, side pane and footer, stacked under 1000px.

**This departs from the standard that all styles live in `@common/ui`**: the devtools look the same in any app, so they
lean on no app's styles. So that they style nothing of the app's either, every selector starts with `.devtools`.

The app loads the fonts: Instrument Serif for titles, Inter for whatever is read and JetBrains Mono for code. Each has a
fallback. The app's `body` should have no margin, as the devtools fill the window.

## Conventions

- **It never depends on an app**: not `@app/*`, `@shrub-app/*` or a `WorkbenchModule`, so any app can use it.
- Element ids start with `devtools-`. There are none yet.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias;
`oxc.decorator.legacy` lets `@Singleton` compile.

- `label.test.ts`: every name shown on a wide map; one with no room hidden; none shown over another, a star or the map's
  edge; and the room for a status.
- `layout.test.ts`: the lines that serve each module of those apps lead from the shell to its star, at two sizes; the
  shared stems and their colour; the roots' dashed lines; the dots on their lines; and one still loading.
- `module-service.test.ts`, against a real `ModuleStatusService`: every module it has recorded, though the service is
  made after they loaded; all of them raised at each change; one moving to its host as it arrives, with the same tone;
  the dependents; and the tones, in turn.
- `package.test.ts`: no app's package among the dependencies, or imported anywhere in `src/`.
- `random.test.ts`: the number the design gives a name, and numbers spread from 0 to 1.
- `stars.test.ts`: a star for each module of those apps, inside the map and clear of the others at three sizes; the
  roots below the shell; the fullest branch in the middle; and one still loading.
- `theme.test.ts`: the compiled theme has no selector or custom property that isn't the devtools' own; ten tones; and a
  failed module's colour wins over its tone.
- `tree.test.ts`: apps of 1, 5, 12 and 32 modules; a module that needs several; the roots; one whose dependencies
  aren't known, or aren't listed; and loops.
- `sample-modules.ts` holds the apps of 5, 12 and 32 modules the map's tests share.
