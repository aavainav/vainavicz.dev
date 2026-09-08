# `packages/support` — map

Read this before opening files under `packages/support`. Each package has its own `CLAUDE.md` with a file map and
task recipes; open that one rather than reading the package's source to orient.

The support app is an internal back-office workbench for the ethos system: sign in against an agency, then browse
and edit that agency's users, agencies, code lists, form configurations, ticket numbers and reports, and enter data
into the forms assigned to the agency.

## The packages

| Package | Name | What it owns |
| --- | --- | --- |
| [workbench/](workbench/) | `@support/workbench` | The host app. DI module, routing, session/auth, api client services, editable-form service, modal/toast/alert, the shell (sidebar + toolbar). Everything else depends on it. |
| [login/](login/) | `@support/login` | The `/login` route: agency dropdown, credentials, session creation. |
| [logout/](logout/) | `@support/logout` | The `/logout` route: ends the ethos session, clears session storage, returns to login. |
| [areas/overview/](areas/overview/) | `@areas/overview` | The workbench index route — a greeting. The smallest complete area; copy it for a new one. |
| [areas/agencies/](areas/agencies/) | `@areas/agencies` | Agency list and the add/edit agency page. |
| [areas/code-lists/](areas/code-lists/) | `@areas/code-lists` | Code list list and details. Largely scaffolding. |
| [areas/data-entry/](areas/data-entry/) | `@areas/data-entry` | The forms assigned to the agency, and mounting a blank catalog form to enter data into. Joins ethos form configurations to the form catalog. |
| [areas/form-configurations/](areas/form-configurations/) | `@areas/form-configurations` | The agency's formio form configurations, with model and validation-rule treeviews. |
| [areas/queues/](areas/queues/) | `@areas/queues` | Placeholder area — module, empty service, empty page. |
| [areas/reports/](areas/reports/) | `@areas/reports` | Report search and the per-report tabbed viewer. Owns the nav-tab registry and the record → form data mappers. The largest area. |
| [areas/ticket-numbers/](areas/ticket-numbers/) | `@areas/ticket-numbers` | Paged, filterable ticket number table with CSV export. |
| [areas/users/](areas/users/) | `@areas/users` | User list and the add/edit user page. |

Dependency direction (nothing points back up):

```
@api/*   @common/*   @shrub/core
    └────────┴────────────┘
              ↓
      @support/workbench  ←──  @support/login, @support/logout
              ↑
              ├──  @areas/overview, agencies, code-lists, form-configurations,
              │    queues, ticket-numbers, users
              │
              └──  @areas/data-entry, @areas/reports  ──→  @forms/*
```

Only two areas reach into `packages/forms`: `data-entry` (`@forms/catalog`, `@forms/core`, `@forms/report-viewer`)
and `reports` (the same three plus `@forms/s438` and `@forms/public-contact-or-warning` for their data contracts).
Both mount forms through `ReportViewerPanel` — see [packages/forms/report-viewer/CLAUDE.md](../forms/report-viewer/CLAUDE.md).

## Every package is a shrub module plus a bootstrapper

The five files are the same everywhere, and a new area is these five files:

1. **`src/module.ts`** — an `IModule` with `readonly name`, `readonly dependencies = [WorkbenchModule]`,
   `configureServices` (register the area's services) and `configure` (register the area and its child routes with
   `IWorkbenchConfiguration`).
2. **`src/bootstrapper.ts`** — one line: `export const bootstrapper: IModuleBootstrapper = () => () => import("./module").then(m => m.XModule);`
3. **`src/services/`** — `createService<T>("area-<name>-service")` + a `@Singleton` (or `@Transient`) class.
4. **`src/models/`** — a `Model<T>` subclass per entity (see the model recipe below), or plain interfaces.
5. **`src/index.ts`** — `export * from "./module";` plus `export { bootstrapper as XBootstrapper } from "./bootstrapper";`

The host app lists every bootstrapper in [packages/examples/01-support/src/main.tsx](../examples/01-support/src/main.tsx).
**A new package is not loaded until it is added there.**

## The boot sequence

`WorkbenchBootstrapper.start({ bootstrappers, settings })` ([workbench/src/bootstrapper.ts](workbench/src/bootstrapper.ts)):

1. Loads a throwaway module **named `"workbench"`** (the name matters — it is how `IWorkbenchOptions` binds to the
   settings) that registers only `SessionManager` + `SessionStorageStateService`, and grabs the session manager.
2. `await sessionManager.loadSession()` — reads the session out of `sessionStorage`.
3. Calls every bootstrapper with the current session; each returns a lazy module import (or `undefined` to opt out,
   which is how an area can be hidden from a user who should not see it).
4. Loads `WorkbenchModule` plus those modules, re-registering the **already-loaded** session manager instance so the
   session survives into the real container.

`WorkbenchModule.configure` then registers the `workbench` (`/`) and `not-found` (`*`) routes, `await next()`s so
every other module can register its routes, wires the api gateways, and only **then** calls `createRouter()` —
react-router needs a non-empty route array at creation, so routes cannot be patched in afterwards.

## The two registration seams

```ts
config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration)
```

- **`registerArea({ name, menu })`** — for anything that gets a **sidebar entry**. The name is kebab-cased and must
  be unique; `menu.route` is registered as a child of the `workbench` route. `menu.order` sorts the sidebar
  (ascending, no order sorts last).
- **`registerChildRoute("workbench", route)`** — for the area's own detail routes (`/user/:userId`), which have no
  sidebar entry of their own.
- **`registerRoute(route)`** — for a **top-level** route outside the workbench shell. Only login and logout use it.
- **`useClient(clientType, factory)`** — wires an `@api/*` remote gateway client. Only `gateways.ts` uses it.

A route needs an `index` or a `path`, and is always `lazy` (`() => import("./components").then(m => ({ Component: m.X }))`).

## Conventions that hold everywhere

- **Class and interface members are alphabetical** within a group (properties, then public methods; `private`/
  `protected` helpers last). Insert new members at their alphabetical position.
- **New behavior belongs in a DI-registered service**, not a standalone utility function.
- **Doc comments are JSDoc `/** */`**, not `//`. Trivial single-field getters are one-liners with no doc comment.
- **Keep new dependencies to a minimum.**
- **A cached, agency-scoped service clears itself on logout.** Any service holding agency data subscribes in its
  constructor:

  ```ts
  this.sessionService.onSessionChanged(() => {
      if (!this.sessionService.currentSession) {
          this.cache.clear();
      }
  });
  ```

- **Models extend `Model<T>` from `@common/model`**: a readonly `I<Name>` snapshot interface, an
  `ICreate<Name>Options`, an `I<Name>Model`, the class with `getSnapshot()`, a static `create()` that assigns
  `crypto.randomUUID()`, and a `protected getValidation()` returning `createValidation(zod.object({ ... }))`.
  `validate()` returns a new model carrying `errors`; `hasError(field)` and `errors.<field>` drive the UI.
- **UI is `@common/ui` `C*` components**, imported from their deep path (`@common/ui/dist/components/button`), laid
  out as `CPage` → `CPageHeader` → `CPageContent`. Element ids are `<area>-<element>__<part>`
  (`agency-details__ori`, `page-header-add-agency__button`).
- **A list page and a details page are separate components, with a `*-loader` between them.** The loader owns the
  fetch, the `isLoading` spinner and the `CAlert` error state, and renders the details component only once it has a
  model. Newer areas (data-entry) use `CAsyncLoader` instead of hand-rolling that effect.
- **`Mutable<T>`** (`{ -readonly [P in keyof T]: T[P] }`) is the repo's escape hatch for assigning a service's
  `readonly` backing field: `(<Mutable<XModel>>this._x) = model;`. It is redeclared per package rather than shared.

## Build

`yarn build-support` from the repo root builds the host app; `yarn dev-support` runs it on vite. Per package:
`yarn build` (`tsc -b .`), `yarn clean`. Every package's `tsconfig.json` extends `../tsconfig.base.json` (areas:
`../../tsconfig.base.json`), which sets `composite`, `declaration` and `react-jsx`.
