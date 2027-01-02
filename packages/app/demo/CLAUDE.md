# `@app/demo`

A demo app, so that the site has more than one app to show. It is made of sample modules that do nothing yet: choosing
it in the list of apps redraws the drawing with them.

Module dependencies: `WorkbenchModule`, and its own `NotesModule`, `CalendarModule` and `RemindersModule`. Package
dependencies: `@app/workbench`, `@common/module-loader`, `@shrub/core`.

## Exports

| Export | What it is |
| --- | --- |
| `DemoBootstrapper` | What the web app's `main.tsx` lists: `name: "demo"`, and the lazy import of the module, so it loads in a chunk of its own, with the sample modules in it. |

## How it works

`DemoModule` registers the app with the workbench in its `configure` (`IWorkbenchConfiguration.registerApp`), under its
own name, `demo`, and the title "Demo app". Its page, at `/app/demo`, is `DemoPage` in `src/components/`, built from the
workbench's parts: what the app is, its facts, and the code of `reminders`, in `src/sample.ts`. It adds no element ids.

**The sample modules are in `src/modules/`**, one to a file: `notes`, `calendar`, and `reminders`, which needs
`calendar`. Each is only a name and what it needs. The workbench, and the two modules it needs, bring the app's modules
to six.

## Tests

`yarn test` runs under `jsdom`, against the workspace packages' source through the vitest alias.
`demo-bootstrapper.test.ts` loads the module into the real workbench, which then holds the app, with its sample modules
and the ones the workbench needs; and `reminders` needs `calendar`. `demo-page.test.ts` opens the page at its address.
`sample.test.ts` checks that the sample is the code of `reminders`.
