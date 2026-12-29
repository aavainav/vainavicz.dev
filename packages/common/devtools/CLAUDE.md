# `@common/devtools`

Devtools for an app built from `@shrub/core` modules: its modules as a map and a list, and a page for each. **It is
being built**, with nothing exported yet; each part is described here as it is added.

It is not a shrub module: it has no bootstrapper and registers no services. An app that uses it must load its modules
with `@common/module-loader`, whose record of them it shows.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency
this package is built on.

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@common/module-loader`, `@common/react`,
`@shrub/core`, `react-router`.

## The map

`src/map/` works out the map's shape from the modules' names and dependencies. It is pure functions, and knows
nothing of React, services, colours or a module's status.

- `tree.ts`: `createTree(modules, shell)` finds what each module hangs from: of the modules it needs, the one furthest
  from the shell. What the shell needs, and what those need, are its roots (`isRoot`), and hang below it. A module
  whose dependencies aren't known yet hangs from the shell, so it can move once it arrives.
- `random.ts`: `toRandom(text)` gives a name the same number every time, so the map keeps its shape. Its constants are
  the design: changing one changes every map.

## Conventions

- **It never depends on an app**: not `@app/*`, `@shrub-app/*` or a `WorkbenchModule`, so any app can use it.
- Element ids start with `devtools-`. There are none yet.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias;
`oxc.decorator.legacy` lets the loader's `@Singleton` compile.

- `package.test.ts`: no app's package among the dependencies, or imported anywhere in `src/`.
- `random.test.ts`: the number the design gives a name, and numbers spread from 0 to 1.
- `tree.test.ts`: apps of 1, 5, 12 and 32 modules; a module that needs several; the roots; one whose dependencies
  aren't known, or aren't listed; and loops.
- `sample-modules.ts` holds the apps of 5, 12 and 32 modules the map's tests share.
