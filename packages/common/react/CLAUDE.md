# `@common/react`

The shrub module that bootstraps a React app: `ReactModule` renders one component tree into `#root`, and
`ServicesContext`/`useServices`/`useService` are the bridge between shrub's DI container (`IServiceCollection`) and
the React tree — every `useService(IThing)` call in the site goes through this. It is one file,
`src/index.ts`, but for `useObservableValue` (`src/use-observable-value.ts`).

Module dependencies: none. Package dependencies: `@common/event-emitter`, `@shrub/core`.

## Exports

| Export | What it is |
| --- | --- |
| `ReactModule` | `implements IModule`, `name: "react"`. Owns the react-dom root and the one app rendered into it. |
| `IReactConfiguration` / `IReactConfiguration` (interface) | Config token a dependent module resolves during `configure()` to call `render(node)` (queues the app) or `configure(root => …)` (runs against the real `Root` immediately, before it renders). |
| `IReactRootService` / `IReactRootService` (interface) | Service token exposing the created `Root` (`.root`) — `undefined` until `ReactModule.configure` has run. |
| `ServicesContext` | `createContext<IServiceCollection \| undefined>(undefined)`. Nothing in this package renders its `.Provider` — see below. |
| `useServices()` | Reads the `IServiceCollection` off `ServicesContext`, throwing if there is no provider above. |
| `useService<T>(service)` | `useServices().get<T>(service)` — the one hook almost everything actually uses. |
| `useObservableValue(observable)` | Answers the value an `IObservableValue` (`@common/event-emitter`) holds, and renders again each time it changes. How a component follows what a service holds: `useObservableValue(appService.apps)`. |

## How it works

`ReactModule.configure` does three things in order:

1. Require `document.getElementById("root")` to already exist (throws otherwise), then `createRoot` it.
2. `await next()` — every dependent module's own `configure()` runs here, which is the **only** window in which
   `IReactConfiguration.render(...)` and `.configure(...)` are meaningful: `render` just stores the node on `this.app`
   for later, but `configure(callback)` calls `callback(this.root!)` **synchronously and immediately** rather than
   queuing it, so it only does anything useful if called from inside `next()`, after `this.root` exists and before
   the eventual `this.root.render(...)`.
3. `this.root.render(this.app ?? null)`.

**`render` can be called once.** The check (`if (this.app) throw`) trips the moment a *second* call is made, which
is before `next()` resolves and well before the real DOM commit in step 3 — the error fires on "already queued," not
literally "already rendered," despite its message.

**This package never renders `ServicesContext.Provider` itself.** Whichever module renders the app wraps it in one.
Outside a provider every `useService` call throws `"useService must be used within a ServicesProvider"`; a
component's test mounts it inside `<ServicesContext.Provider value={services}>`.

## Tests

`yarn test` runs under `jsdom` (it creates a real `react-dom` root), on `pool: "vmThreads"`. `react-module.test.ts`
drives `ReactModule` directly, through a hand-built initializer, `@common/testing`'s `fakeConfigurator` and a real
`ServiceMap`, and `use-service.test.ts` and `use-observable-value.test.ts` call the hooks through its `renderHook`. The
config runs `@common/testing`'s setup file, which tells React it is under test and takes down what a test mounted, so no
file does either itself.
