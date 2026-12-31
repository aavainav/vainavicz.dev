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
under its own name, `vainavicz-dev`. What its page shows, at `/app/vainavicz-dev`, is in `src/page.ts`: what the site is,
facts about it, and the web app's `main.tsx`, trimmed. The workbench draws it, so this package has no element ids.

## Tests

`yarn test` runs under `jsdom`, against the workspace packages' source through the vitest alias.
`vainavicz-dev-bootstrapper.test.ts` loads the module into the real workbench, which then holds the app, with
the modules it needs: `workbench`, `react` and `react-router`. `page.test.ts` checks the page's sample against the real
`main.tsx`: its imports, and the call that starts the site.
