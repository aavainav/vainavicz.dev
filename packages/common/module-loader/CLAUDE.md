# `@common/module-loader`

The site's own module loader, in place of @shrub/core's `ModuleLoader.load`: it loads shrub modules as shrub's does,
with the same hooks in the same order, but **every area's chunk downloads at once**, **each module is kept apart**, so
one that fails takes only the modules that need it down with it, and **each module's status is recorded**, so the site
can show what loaded. Not a shrub module: plain TypeScript built on shrub's types and its `ServiceMap`.

@shrub/core is Jeremy Vainavicz's ([github.com/jjvainav/shrub](https://github.com/jjvainav/shrub), MIT), a dependency
the site is built on; this package uses its public exports only, and writes its own walk because shrub's is private.

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@shrub/core`.

## Exports

| Export | What it is |
| --- | --- |
| `ModuleLoader` | `new ModuleLoader().load({ bootstrappers, modules })`: loads the main bundle's `modules` and every bootstrapper's, and answers the services once each module has loaded or failed. `statuses` is its `IModuleStatusService`, there from the moment it is made. A loader loads once. The workbench's `WorkbenchBootstrapper.start` calls it. |
| `IModuleBootstrapper` | What an area or a project exports, and the web app's `main.tsx` lists: `{ name, load }`, the name of the module it imports and the lazy import of it (`load: () => import("./module").then(module => module.WorkspaceModule)`), so the module loads as a chunk of its own and can be shown loading, or failed, before it arrives. |
| `IModuleLoaderOptions` | What `load` is given: `bootstrappers` and `modules`. |
| `ModuleSorter` / `ISortedModule` | Puts modules in the order the loader loads them: `add(dependency, name?)` answers the module's name, and `modules` answers each module put with the names of the modules it `needs`. See *Order*. vainavicz.dev's chart puts its modules in order with it too. |
| `IModuleStatusService` / `ModuleStatusService` | Where each module is: `entries`, one per module in the order each was first heard of, and `onChanged`, raised with a module's entry each time it changes; the loader calls `setLoading`, `setArrived`, `setLoaded` and `setFailed`. See *Statuses*. |
| `IModuleEntry`, `IModuleError`, `ModuleStatus`, `ModuleStep` | A module as recorded: its `name`, `status` (`"failed" \| "loaded" \| "loading"`), the names of the modules it `needs`, when it arrived (`arrivedAt`), and what went wrong (`error`: its `message`, `stack` and the `step`, `"configure" \| "configureServices" \| "import" \| "initialize"`). |

## How it works

`load` runs as shrub's `ModuleLoader.load` does, in this order:

1. **It registers `IModuleStatusService`** in its `ServiceMap` before any module, so every module can read it.
2. **It puts the main bundle's modules in order**, the workbench and what it needs, so they come first in the order
   and in the statuses.
3. **It asks for every bootstrapper's import at once**, so the chunks download side by side, where shrub's walk would
   await each in turn. Each is `loading` until it lands, and its arrival time (`performance.now()`) is noted.
4. **It puts each bootstrapper's module in order in the order `main.tsx` lists them**, whatever order they land in,
   so the site loads the same way each time.
5. **Then shrub's hooks**: `initialize` on every module, `configureServices` on every module into the one
   `ServiceMap`, which is then frozen, and `configure` as one chain with `next`: a module's `next()` configures every
   module after it, and the chain goes on past a module that never calls it. A module is `loaded` once its `configure`
   resolves, so `ReactModule`, which awaits `next()` to draw once the rest have configured, loads after them.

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
  failed.` The rest load.
- An import that rejects, or a bootstrapper's module that can't be put in order, fails at `import`. A module put ahead
  of one refused is in the order all the same, and loads.
- **A main-bundle module that can't be put in order rejects the load**: the site can't start without the workbench.

## Statuses

`ModuleStatusService` keeps an entry per module, replaced at each change, and raises it. A module first heard of is
added as `loading`: a bootstrapper's when its download begins, by the name the bootstrapper gives it; any other when
it is put in order. `setArrived` adds `needs` and `arrivedAt` (none for a module of the main bundle, or one that came
in another's chunk). `setFailed` reads what was thrown as words when it isn't an `Error`. They are kept in memory only:
a reload loads the site afresh. The devtools' status bar follows them.

## Tests

`yarn test` runs under `node`, on `pool: "vmThreads"`, against `@common/event-emitter`'s source through the vitest
alias; `oxc.decorator.legacy` lets `@Singleton` compile.

- `module-status-service.test.ts`: a module first heard of added as loading and raised; arrived, then loaded, each
  replacing its entry and raised; a failure with its message, stack and step; something thrown that isn't an `Error`
  read as words; and the entries in the order each was first heard of.
- `module-sorter.test.ts`: modules after the ones they need, each `add` answering its name; a class made once; a
  module given itself, and one whose name is put already left where it is; shrub's refusals in shrub's words; and a
  bootstrapper whose module has another name.
- `module-loader.test.ts`: the same hooks in the same order as shrub's own `ModuleLoader`, run over the same modules
  with their imports as dependencies; every import asked for at once, the modules loaded in the order listed whatever
  order they land in; a configuration one module registers answered to a later one; the statuses, loading before an
  import lands, then arrived and loaded, with no arrival time for the main bundle's; a failed import failing the
  modules that need it while the rest load; a throw in `initialize`, `configureServices` or `configure` failing its
  module and those that need it at that step; a bootstrapper's misnamed module, a loop and settings each failing; and
  a loop in the main bundle rejecting the load.
