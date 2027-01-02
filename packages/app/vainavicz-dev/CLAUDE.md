# `@app/vainavicz-dev`

vainavicz.dev, this site, as one of the apps it shows. The shell opens first, then this module joins it as any other app
would.

Module dependencies: `WorkbenchModule`. Package dependencies: `@app/workbench`, `@common/module-loader`, `@shrub/core`.

## Exports

| Export | What it is |
| --- | --- |
| `VainaviczDevBootstrapper` | What the web app's `main.tsx` lists: `name: "vainavicz-dev"`, and the lazy import of the module, so it loads in a chunk of its own. |

## How it works

`VainaviczDevModule` registers the app with the workbench in its `configure` (`IWorkbenchConfiguration.registerApp`),
under its own name, `vainavicz-dev`. Its page, at `/app/vainavicz-dev`, is `VainaviczDevPage` in `src/components/`,
built from the workbench's parts: what the site is, its facts, and the web app's `main.tsx`, trimmed, in
`src/sample.ts`. It adds no element ids.

## Tests

`yarn test` runs under `jsdom`, against the workspace packages' source through the vitest alias.
`vainavicz-dev-bootstrapper.test.ts` loads the module into the real workbench, which then holds the app, with the
modules it needs: `workbench`, `react` and `react-router`. `vainavicz-dev-page.test.ts` opens the page at its address.
`sample.test.ts` checks the sample against the real `main.tsx`: its imports, and the call that starts the site.
