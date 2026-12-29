# `@common/module-loader`

The site's own module loader, in place of @shrub/core's `ModuleLoader.load`: it loads shrub modules with shrub's
hooks, but **progressively**, the main bundle's modules first, drawing the site, then each area's as its chunk lands;
**every area's chunk downloads at once**; **each module is kept apart**, so one that fails takes only the modules that
need it down with it; and **each module's status is recorded**, so the site can show what loaded. Not a shrub
module: plain TypeScript built on shrub's types and its `ServiceMap`.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency
the site is built on; this package uses its public exports only, and writes its own walk because shrub's is private.

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@shrub/core`.

## Exports

| Export | What it is |
| --- | --- |
| `ModuleLoader` | `new ModuleLoader().load({ bootstrappers, modules })`: loads the main bundle's `modules`, which draw the site, then every bootstrapper's as its chunk lands, and answers the services once each module has loaded or failed. `statuses` is its `IModuleStatusService`, there from the moment it is made. A loader loads once. The workbench's `WorkbenchBootstrapper.start` calls it. |
| `IModuleBootstrapper` | What an area or a project exports, and the web app's `main.tsx` lists: `{ name, load }`, the name of the module it imports and the lazy import of it (`load: () => import("./module").then(module => module.WorkspaceModule)`), so the module loads as a chunk of its own and can be shown loading, or failed, before it arrives; and a `category`, for a site that groups its modules. |
| `IModuleLoaderOptions` | What `load` is given: `bootstrappers` and `modules`. |
| `ModuleSorter` / `ISortedModule` | Puts modules in the order the loader loads them: `add(dependency, name?)` answers the module's name, and `modules` answers each module put with the names of its `dependencies`. See *Order*. |
| `IModuleStatusService` / `ModuleStatusService` | Where each module is: `entries`, an `IObservableValue`, is one per module in the order each was first heard of, and changes as any of them does; the loader calls `setLoading`, `setArrived`, `setLoaded` and `setFailed`. `getModuleDependencies(name)` answers every module the one named needs, and what those need in turn, the nearest first; none for one it hasn't heard of, or whose `dependencies` aren't known yet. See *Statuses*. |
| `IModuleEntry`, `IModuleError`, `ModuleLifecycleMethod`, `ModuleStatus`, `ModuleStep` | A module as recorded: its `name`, `status` (`"failed" \| "loaded" \| "loading"`), whether `main.tsx` lists it (`isListed`), its `category` if its bootstrapper gives one, the names of its `dependencies`, which `lifecycleMethods` it defines, when it arrived (`arrivedAt`), and what went wrong (`error`: its `message`, `stack` and the `step`, `"configure" \| "configureServices" \| "import" \| "initialize"`). |

## How it works

`load` runs shrub's hooks as shrub's `ModuleLoader.load` does, but progressively, in this order:

1. **It registers `IModuleStatusService`** in its `ServiceMap` before any module, so every module can read it.
2. **It puts the main bundle's modules in order**, the workbench and what it needs, so they come first in the order
   and in the statuses.
3. **It asks for every bootstrapper's import at once**, so the chunks download side by side, where shrub's walk would
   await each in turn. Each is `loading` until it lands, and its arrival time (`performance.now()`) is noted.
4. **It loads the main bundle's modules without waiting for any chunk**, running shrub's hooks over them (below), so
   `ReactModule`, which awaits `next()` to draw once the rest of the main bundle has configured, draws the site
   straight away.
5. **Then each bootstrapper's module as its chunk lands**, whatever order they land in: it is put in order, with any
   module it brings that isn't in yet, and their hooks run. One that needs a module from an earlier chunk waits until
   that module has loaded or failed, and waits for no other, so a slow module holds up only those that need it.
6. **Once every module has loaded or failed, the `ServiceMap` is frozen** and `load` resolves. Until then it takes
   each group's registrations: shrub refuses a registration only once its map is frozen (and `registerInstance` not
   even then).

**Shrub's hooks run over each group of modules**, the main bundle's and then each chunk's, as shrub's run over its
whole load: `initialize` on every module of the group, `configureServices` on each into the one `ServiceMap`, then
`configure` as one chain with `next`: a module's `next()` configures every module of its group after it, and the
chain goes on past a module that never calls it. A module is `loaded` once its `configure` resolves.

What each hook is handed is shrub's shape, made here: `initialize` gets `config(type).register(callback)`, which keeps
the configuration, and `configure` gets `config.get(type)`, which calls it with the configurator (or throws `Config
<key> not found`), `options.get`, `services` and `next`. **There are no settings**: the site has none, so `settings`
is empty and `bindToOptions` throws, failing the module that calls it.

## Order

`ModuleSorter` puts each module after the modules it needs, as shrub's walk does: a class is made once, so a class
reached again is the same module; a module whose name is put already stays where it is; and what shrub refuses it
refuses in shrub's words: a loop (`Circular dependency has been detected with module <name>`), an object that isn't a
module (`Object (<class>) is not a module.`), two instances of one class (`Duplicate module instances <name>.`) and
anything else (`Invalid dependency type (<type>).`). **A dependency is a module or its class**; an import is a
bootstrapper's alone. A bootstrapper's module must have the name the bootstrapper gives it, else `The bootstrapper of
<name> imports a module named <other>.`

## Failures

- **A module that fails at any step is marked `failed`** with the step and what was thrown, and written to the console
  (`<name> failed in <step>.`). Its later steps are skipped.
- **Every module that needs a failed one fails with it**, at the step it reaches, with `It needs <name>, which
  failed.`: `initialize` for a module in a later chunk, as its hooks start after the failed one's group has run. The
  rest load.
- An import that rejects, or a bootstrapper's module that can't be put in order, fails at `import`. A module put ahead
  of one refused is in the order all the same, and loads. So does one whose own import rejects once another's chunk has
  brought it.
- **A main-bundle module that can't be put in order rejects the load**: the site can't start without the workbench.

## Statuses

`ModuleStatusService` keeps an entry per module in an `ObservableValue`: each change sets a new list, with that module's
entry replaced, so a component can follow `entries` with `useObservableValue`. A module first heard of is added as
`loading`: a bootstrapper's when its download begins, by the name the bootstrapper gives it, marked `isListed`, with its
`category`; any other when it is put in order. Every download begins before the main bundle's modules run, so a site can
list its modules from its first draw, as the shrub site does. `setArrived` adds `dependencies` and `arrivedAt` (none for a
module of the main bundle, or one that came in another's chunk; a bootstrapper's module that another's chunk brought
first is given its time once its own import resolves), and `lifecycleMethods`: which of `initialize`,
`configureServices` and `configure` the module defines, in that order. An empty list means it defines none of them;
none recorded means it was never put in order, as when its import fails. Shrub's fourth, `dispose`, is left out, as the
loader never calls it. `setFailed` reads what was thrown as words when it isn't an `Error`. They are kept in memory
only: a reload loads the site afresh.

## Tests

`yarn test` runs under `node`, on `pool: "vmThreads"`, against `@common/event-emitter`'s source through the vitest
alias; `oxc.decorator.legacy` lets `@Singleton` compile.

- `module-status-service.test.ts`: a listed module added as loading, its category kept; arrived, then loaded, each
  replacing its entry; the entries raised at each change; a failure with its message, stack and step; something thrown
  that isn't an `Error` read as words; the entries in the order each was first heard of; and what a module needs,
  followed all the way down without the module itself: the nearest first, one needed two ways answered once, modules
  that need each other, and one not heard of, or whose dependencies aren't known yet.
- `module-sorter.test.ts`: modules after the ones they need, each `add` answering its name; a class made once; a
  module given itself, and one whose name is put already left where it is; shrub's refusals in shrub's words; and a
  bootstrapper whose module has another name.
- `module-loader.test.ts`: the main bundle's hooks in the same order as shrub's own `ModuleLoader`, run over the same
  modules with their imports as dependencies; the main bundle loaded without waiting for any chunk, then a
  bootstrapper's module, every hook, once it lands; every import asked for at once, each module loaded as it
  lands, waiting for none listed before it; a module still configuring holding up only those that need it; a
  configuration one module registers answered to a later one; the services
  a bootstrapper's module registers taken, and frozen once every module has loaded; the statuses, loading before an
  import lands, then arrived and loaded, with no arrival time for the main bundle's; a bootstrapper's category
  recorded before its module arrives; the lifecycle methods of a module that defines all, some or none of them, and
  nothing for one whose import fails; a failed import failing the
  modules that need it while the rest load; a module that another's chunk brought first kept when its own import then
  fails, and given its time when it resolves; a throw in `initialize`, `configureServices` or `configure` failing its
  module at that step, and the module that needs it at its first; a bootstrapper's misnamed module, a loop and settings
  each failing; and a loop in the main bundle rejecting the load.
