# `@projects/shrub-core`

@shrub/core, as a project the workspace opens: one shrub module that registers it through
`IWorkspaceConfiguration.registerProject`, with its manifest entry (`@shrub/core`, sixth and last in `order`, kind
`"dep"`), the file `/project/shrub-core` shows (`shrub-core/main.ts`), and what it draws beside it.

**@shrub/core is not this site's author's.** It is Jeremy Vainavicz's module loader and DI container
([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency the site is built on. Everything
here presents it that way: the `"dep"` kind in the manifest, the sample's first lines, and the chart's caption. Keep it
so in any change.

Module dependencies: `WorkspaceModule`. Package dependencies: `@app/workbench` (for `IModuleBootstrapper`),
`@areas/workspace`, `@shrub/core`; `@common/testing` for the tests.

Built from [`@projects/atom-forms`](../atom-forms/CLAUDE.md), the template for a project, and named the same way: the
package's name in kebab case everywhere (`@shrub/core` is `shrub-core`).

## Files

| Path | Contents |
| --- | --- |
| `src/index.ts` | Exports `ShrubCoreProjectBootstrapper` and nothing else, so the module loads in a chunk of its own. |
| `src/bootstrapper.ts` | The lazy module import, while the control panel has the module on (`controlPanel.ifOn("project-shrub-core", ...)`). |
| `src/module.ts` | `ShrubCoreProjectModule`, `name: "project-shrub-core"`. Registers the project in `configure`. |
| `src/source.ts` | The text of `shrub-core/main.ts`, as a template string: how this site uses shrub, trimmed from the workspace's own module. A `WorkspaceModule` offers `IWorkspaceConfiguration` (`initialize`), registers `IProjectService` (`configureServices`) and lists the projects after `await next()` (`configure`); a `ShrubCoreProjectModule` depending on it registers itself; `ModuleLoader.load` starts them. A sample, not a file that runs: `./services` and `./workbench` stand in for the site's own. |
| `src/components/preview.tsx` | What it draws beside its file, loaded lazily in its own `shrub-core-preview` chunk: a flowchart of the sample's `ModuleLoader.load`, and the credit. |
| `src/components/workflow-step.tsx` | `WorkflowStep`: one of the chart's steps, a box with an arrow down, drawn with the marker the chart defines. |

## The chart

`Preview` draws a flowchart of what loading the sample does, as an SVG in a `<figure>`, in `@common/ui`'s `workflow`
styles. It follows shrub's own `load()`, which sorts the modules dependencies first, runs `initialize` on every module,
then `configureServices` on every module, then works through `configure` one module at a time with one shared
iterator (`next()` runs the rest of that iterator):

- **Terminals** (rounded): the call, `ModuleLoader.load([ShrubCoreProjectModule])`, and what it answers.
- **Steps** (boxes, drawn by `WorkflowStep`, each with an arrow down): `discover: dependencies first`, `1 initialize,
  every module`, `2 configureServices, every module`, `3 configure the next module`, each with what the sample does
  there under its title.
- **Decisions** (diamonds): `awaits next()?`, whose yes goes to a box saying the rest configure first (the workspace
  waiting while the project registers), and `modules left?`, whose yes loops back to step 3 and whose no ends the load.

The drawing is 640 by 760 units and scales to the preview's width; below 480px it keeps that width and the figure
scrolls sideways. The arrowhead is an SVG marker, so it needs an id, `shrub-core-arrow`. Under the drawing, the caption
credits shrub's author.

**The chart is static, and must agree with the sample.** Its numbers match the sample's `// 1.`, `// 2.`, `// 3.`
comments, and its module names match the sample's classes. A change to one is a change to the other, and
`preview.test.ts` fails until both match.

## Tests

`yarn test` runs under `jsdom` on `pool: "vmThreads"`, against `@common/testing`'s source through the vitest alias.
`preview.test.ts` draws the chart and checks it against the sample: its numbered steps against the sample's `// 1.`
to `// 3.` comments, each over the method it names; its first box against the sample's `ModuleLoader.load` call; and
the modules its notes name, the workbench and then the sample's own, in the order they load. It also checks the
credit: Jeremy Vainavicz named, with a link to shrub's repository, as the sample's first line names him.
