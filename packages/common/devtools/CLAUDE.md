# `@common/devtools`

Devtools for an app built from `@shrub/core` modules: its modules as a map and a list, and a page for each. **So far it
is only the package**, with nothing exported; each part is described here as it is added.

It is not a shrub module: it has no bootstrapper and registers no services. An app that uses it must load its modules
with `@common/module-loader`, whose record of them it shows.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency
this package is built on.

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@common/module-loader`, `@common/react`,
`@shrub/core`, `react-router`.

## Conventions

- **It never depends on an app**: not `@app/*`, `@shrub-app/*` or a `WorkbenchModule`, so any app can use it.
- Element ids start with `devtools-`. There are none yet.

## Tests

`yarn test` runs under jsdom, on `pool: "vmThreads"`, against the `@common` packages' source through the vitest alias;
`oxc.decorator.legacy` lets the loader's `@Singleton` compile.

- `package.test.ts`: no app's package among the dependencies, or imported anywhere in `src/`.
